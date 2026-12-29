/**
 * Receives assignments from thepranay.com/teach/submit/ and saves them in your Google Drive.
 * It runs in your Google account, not on the website.
 *
 * Set up once:
 *   1. Go to script.google.com, make a new project and paste this whole file in.
 *   2. Put a class code between the quotes in CLASS_CODE below, to share with your students. Save.
 *   3. Choose "setup" next to the Run button, press Run and allow access.
 *      The log shows a link to the Drive folder it made.
 *   4. Deploy > New deployment > Web app.
 *      Execute as: Me.  Who has access: Anyone.
 *   5. Copy the web app URL (it ends in /exec) into assignmentsUrl in lib/profile.ts.
 *
 * After changing this file: Deploy > Manage deployments > edit > New version. The URL stays the same.
 */

// Keep the real code here in Apps Script only, not in the website's repository.
// Uploads stay closed while it is empty.
const CLASS_CODE = ""

const FOLDER_NAME = "Assignment submissions"
// Same names as lib/profile.ts, with the kinds of file each one takes.
const SUBJECTS = {
  "Digital Electronics": ["pdf"],
  "Data Science with Python": ["pdf", "ipynb"],
}
const TYPES = { pdf: "application/pdf", ipynb: "application/x-ipynb+json" }
const TIME_ZONE = "Asia/Kolkata"
const MAX_BYTES = 10 * 1024 * 1024
const MAX_PER_DAY = 50 // across all students, so your Drive can't fill up quickly
const MAX_WRONG_CODES = 3 // then that browser is blocked for a day
const DAY = 24 * 60 * 60 * 1000

function setup() {
  Logger.log("Submissions will be saved in: " + rootFolder().getUrl())
  if (!CLASS_CODE.trim()) Logger.log("Remember to fill in CLASS_CODE before you deploy.")
}

/** Run this from the editor if a student gets locked out by mistake. */
function unblockEveryone() {
  PropertiesService.getScriptProperties().deleteProperty("WRONG")
  Logger.log("Everyone can try again.")
}

function doGet() {
  return reply({ ok: true, version: 4, open: Boolean(CLASS_CODE.trim()) })
}

function doPost(event) {
  try {
    return reply(save(JSON.parse(event.postData.contents)))
  } catch (error) {
    console.error(error)
    return reply({ ok: false, message: "Something went wrong while saving. Please try again." })
  }
}

function save(data) {
  const refuse = (message) => ({ ok: false, message })

  if (!CLASS_CODE.trim()) return refuse("Submissions aren't open yet.")
  const codeProblem = checkCode(data)
  if (codeProblem) return refuse(codeProblem)

  const name = clean(data.name, 80)
  const roll = clean(data.roll, 40).toUpperCase()
  const number = Number(data.assignment)
  if (!name || !roll) return refuse("Please fill in your name and roll number.")
  if (!Object.prototype.hasOwnProperty.call(SUBJECTS, data.subject)) return refuse("Please choose your subject.")
  if (!Number.isInteger(number) || number < 1 || number > 30) return refuse("Please choose the assignment number.")

  const encoded = String(data.file || "")
  if (encoded.length > Math.ceil(MAX_BYTES / 3) * 4) return refuse("That file is larger than 10 MB.")
  const bytes = Utilities.base64Decode(encoded)
  const type = typeOf(bytes)
  if (SUBJECTS[data.subject].indexOf(type) === -1) {
    return refuse(SUBJECTS[data.subject].length > 1 ? "That file isn't a PDF or a notebook." : "That file isn't a PDF.")
  }

  const now = new Date()
  const lock = LockService.getScriptLock()
  lock.waitLock(20000)
  let folder
  try {
    const store = PropertiesService.getScriptProperties()
    const today = Utilities.formatDate(now, TIME_ZONE, "yyyy-MM-dd")
    const [day, count] = (store.getProperty("COUNT") || "").split("|")
    const soFar = day === today ? Number(count) : 0
    if (soFar >= MAX_PER_DAY) return refuse("Too many submissions today. Please tell your teacher.")
    store.setProperty("COUNT", today + "|" + (soFar + 1))
    folder = child(child(rootFolder(), data.subject), "Assignment " + number)
  } finally {
    lock.releaseLock()
  }

  // The time keeps every version when someone submits twice.
  const time = Utilities.formatDate(now, TIME_ZONE, "yyyy-MM-dd HH.mm.ss")
  const fileName = roll + " - " + name + " - " + time + "." + type
  folder.createFile(Utilities.newBlob(bytes, TYPES[type], fileName))
  return { ok: true, fileName }
}

/** Looks inside the file, whatever it is called. It can't tell whether a notebook's code is safe to run. */
function typeOf(bytes) {
  // Every PDF starts with the characters %PDF-
  if ([37, 80, 68, 70, 45].every((byte, i) => bytes[i] === byte)) return "pdf"
  try {
    const notebook = JSON.parse(
      Utilities.newBlob(bytes)
        .getDataAsString("UTF-8")
        .replace(/^\uFEFF/, ""),
    )
    if (Number.isInteger(notebook.nbformat) && Array.isArray(notebook.cells)) return "ipynb"
  } catch (error) {
    // Not JSON, so not a notebook.
  }
  return null
}

/**
 * Google doesn't tell scripts the visitor's IP address, so wrong codes are counted per browser,
 * using a random ID the page keeps. That stops casual guessing, not someone determined.
 */
function checkCode(data) {
  const device = String(data.device || "")
  if (!/^[a-f0-9-]{36}$/.test(device)) return "Please reload the page and try again."

  const lock = LockService.getScriptLock()
  lock.waitLock(20000)
  try {
    const store = PropertiesService.getScriptProperties()
    const now = Date.now()
    // [device, wrong codes, time of the last one], forgotten after a day
    const all = JSON.parse(store.getProperty("WRONG") || "[]").filter((entry) => now - entry[2] < DAY)
    const others = all.filter((entry) => entry[0] !== device)
    const mine = all.find((entry) => entry[0] === device)
    const wrong = mine ? mine[1] : 0
    const blocked = "Too many wrong class codes. You can try again in 24 hours, or ask your teacher."

    if (wrong >= MAX_WRONG_CODES) return blocked
    if (clean(data.code, 60).toLowerCase() === CLASS_CODE.trim().toLowerCase()) {
      if (mine) store.setProperty("WRONG", JSON.stringify(others))
      return null
    }

    // Google allows 9 KB per setting, so keep the latest 120.
    store.setProperty("WRONG", JSON.stringify(others.concat([[device, wrong + 1, now]]).slice(-120)))
    const left = MAX_WRONG_CODES - wrong - 1
    if (!left) return blocked
    return "That class code isn't right. You have " + left + (left === 1 ? " try" : " tries") + " left."
  } finally {
    lock.releaseLock()
  }
}

/** A private folder in My Drive. It is found by ID, so you can rename or move it. */
function rootFolder() {
  const store = PropertiesService.getScriptProperties()
  const id = store.getProperty("FOLDER_ID")
  if (id) return DriveApp.getFolderById(id)
  const folder = DriveApp.createFolder(FOLDER_NAME)
  store.setProperty("FOLDER_ID", folder.getId())
  return folder
}

function child(parent, name) {
  const found = parent.getFoldersByName(name)
  return found.hasNext() ? found.next() : parent.createFolder(name)
}

function clean(value, length) {
  return String(value || "")
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, length)
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON)
}
