"use client"

import { type FormEvent, useState } from "react"
import { Loader2, Upload } from "lucide-react"
import { assignmentsUrl, teaching } from "@/lib/profile"

const subjects = Object.values(teaching)
const takesNotebooks = (course: string) => subjects.some((item) => item.course === course && item.notebooks)
const MAX_BYTES = 10 * 1024 * 1024

const label = "block font-semibold"
const field = "mt-2 block min-h-12 w-full rounded-lg border border-ink/30 bg-surface px-4 py-2.5"

/** Reads the file as base64, without the "data:...;base64," prefix. */
function toBase64(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "")
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}

let device = ""

/** A random ID for this browser, so the script can limit wrong class codes. */
function deviceId() {
  try {
    device = localStorage.getItem("assignment-device") || device || crypto.randomUUID()
    localStorage.setItem("assignment-device", device)
  } catch {
    // Storage is blocked, so the ID only lasts until the page is reloaded.
    device = device || crypto.randomUUID()
  }
  return device
}

async function isNotebook(file: File) {
  try {
    const notebook = JSON.parse(await file.text())
    return Number.isInteger(notebook.nbformat) && Array.isArray(notebook.cells)
  } catch {
    return false
  }
}

async function problemWith(file: File | null, notebooks: boolean) {
  if (!file || !file.size) return "Please choose your file."
  if (file.size > MAX_BYTES) return "That file is larger than 10 MB. Please make it smaller and try again."
  // Look inside the file, so a renamed Word document or photo doesn't get through.
  if ((await file.slice(0, 5).text()) === "%PDF-") return null
  if (!notebooks) return "That file isn’t a PDF. Please export it as a PDF first."
  return (await isNotebook(file)) ? null : "That file isn’t a PDF or a Jupyter notebook (.ipynb)."
}

/** Sends an assignment to google-apps-script/assignments.gs, which saves it in Google Drive. */
export default function AssignmentForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle")
  const [error, setError] = useState<string | null>(null)
  const [receipt, setReceipt] = useState("")
  const [subject, setSubject] = useState("")
  const notebooks = takesNotebooks(subject)

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === "sending") return
    const data = new FormData(event.currentTarget)
    const text = (key: string) => String(data.get(key) ?? "").trim()
    const file = data.get("file") as File | null
    setError(null)

    if (["name", "roll", "subject", "assignment", "code"].some((key) => !text(key))) {
      setError("Please fill in every field.")
      return
    }

    setStatus("sending")
    try {
      const problem = await problemWith(file, notebooks)
      if (problem) {
        setError(problem)
        setStatus("idle")
        return
      }

      // Sent as plain text because Apps Script can't answer the browser's check for JSON requests.
      const response = await fetch(assignmentsUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          name: text("name"),
          roll: text("roll"),
          subject: text("subject"),
          assignment: text("assignment"),
          code: text("code"),
          device: deviceId(),
          file: await toBase64(file!),
        }),
      })
      const result = await response.json()
      if (!result.ok) {
        setError(result.message)
        setStatus("idle")
        return
      }
      setReceipt(result.fileName)
      setSubject("")
      setStatus("done")
    } catch {
      setError("I couldn’t confirm that it arrived. Check your connection and send it again. Sending twice is fine.")
      setStatus("idle")
    }
  }

  if (!assignmentsUrl) {
    return <p className="rounded-lg border bg-surface p-6 text-lg">Submissions aren’t open yet. Check back soon.</p>
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-lg border border-accent/40 bg-accent/5 p-6">
        <p className="text-lg font-semibold">Got it. Your assignment is in.</p>
        <p className="mt-1 text-muted">Saved as:</p>
        <p className="break-words">{receipt}</p>
        <p className="mt-3 text-muted">Take a screenshot if you’d like a receipt.</p>
        <button type="button" onClick={() => setStatus("idle")} className="link mt-4">
          Submit another
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className={label}>
          Your name
          <input name="name" autoComplete="name" maxLength={80} required className={field} />
        </label>
        <label className={label}>
          Roll number
          <input name="roll" autoComplete="off" maxLength={40} required className={field} />
        </label>
        <label className={label}>
          Subject
          <select
            name="subject"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            required
            className={field}
          >
            <option value="" disabled>
              Choose one
            </option>
            {subjects.map(({ course }) => (
              <option key={course}>{course}</option>
            ))}
          </select>
        </label>
        <label className={label}>
          Assignment number
          <select name="assignment" defaultValue="" required className={field}>
            <option value="" disabled>
              Choose one
            </option>
            {Array.from({ length: 30 }, (_, i) => (
              <option key={i + 1}>{i + 1}</option>
            ))}
          </select>
        </label>
      </div>

      <div>
        <label htmlFor="file" className={label}>
          Your file
        </label>
        <input
          id="file"
          name="file"
          type="file"
          // Some phones grey out .ipynb files when it is listed here, so leave it open for those.
          accept={notebooks ? undefined : "application/pdf,.pdf"}
          required
          aria-describedby="file-help"
          className={`${field} cursor-pointer file:mr-4 file:cursor-pointer file:rounded-md file:border-0 file:bg-accent file:px-4 file:py-1.5 file:font-bold file:text-on-accent`}
        />
        <p id="file-help" className="mt-2 text-sm text-muted">
          {notebooks ? "PDF or Jupyter notebook (.ipynb), up to 10 MB" : "PDF only, up to 10 MB"}
        </p>
      </div>

      <div>
        <label htmlFor="code" className={label}>
          Class code
        </label>
        <input
          id="code"
          name="code"
          autoComplete="off"
          autoCapitalize="none"
          maxLength={60}
          required
          aria-describedby="code-help"
          className={`${field} sm:max-w-[50%]`}
        />
        <p id="code-help" className="mt-2 text-sm text-muted">
          The one I shared in class
        </p>
      </div>

      <div role="alert">{error && <p className="font-medium text-accent">{error}</p>}</div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === "sending" ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
        ) : (
          <Upload className="h-4 w-4" aria-hidden />
        )}
        {status === "sending" ? "Uploading…" : "Submit assignment"}
      </button>
    </form>
  )
}
