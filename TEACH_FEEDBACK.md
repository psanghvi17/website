# Anonymous teaching feedback (teach.thepranay.com)

Students open **https://teach.thepranay.com** and send anonymous notes about the class. Messages are emailed to you via Web3Forms. Cloudflare Turnstile + a honeypot field reduce spam. The site stays on GitHub Pages (static export) — no server required.

## 1. Web3Forms (email delivery)

1. Sign up at [web3forms.com](https://web3forms.com) with the inbox that should receive feedback (e.g. `sanghvipranay17@gmail.com`).
2. Create a form and copy the **Access Key**.
3. In Web3Forms → your form → **Spam Protection**, enable **Cloudflare Turnstile** and paste your Turnstile **secret** key.
4. Optionally set a custom subject template and disable “from name” display if you prefer.

## 2. Cloudflare Turnstile (captcha)

1. Open [Cloudflare Turnstile](https://dash.cloudflare.com/?to=/:account/turnstile).
2. Create a widget (Managed mode is fine).
3. Allowed hostnames: `teach.thepranay.com`, `thepranay.com`, `localhost`.
4. Copy the **Site Key** into env; put the **Secret Key** only in the Web3Forms Turnstile settings (not in this repo).

## 3. Environment variables

Locally, copy `.env.example` → `.env.local`:

```bash
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_key
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your_turnstile_site_key
```

For GitHub Pages production, add the same two values under  
**Settings → Secrets and variables → Actions → Repository secrets**  
(not Environment secrets — the build job cannot see those):

- `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`

Then re-run **Actions → Deploy to GitHub Pages** (or push a commit) so Next.js rebuilds with the keys baked in.

## 4. DNS + Cloudflare redirect for teach.thepranay.com

GitHub Pages only allows **one** custom domain per site (`thepranay.com`). It will **not** serve `teach.thepranay.com` directly — you’ll see *“There isn’t a GitHub Pages site here.”*

Use Cloudflare to send the subdomain to the live page:

### DNS record
| Type  | Name  | Target                 | Proxy        |
| ----- | ----- | ---------------------- | ------------ |
| CNAME | teach | `psanghvi17.github.io` | **Proxied** (orange cloud) |

(A records to GitHub IPs also work if Proxied.)

### Redirect Rule (required)
Cloudflare dashboard → **Rules** → **Redirect Rules** → Create rule:

1. **Name:** `teach subdomain → /teach`
2. **If…** Custom filter: `http.host eq "teach.thepranay.com"`
3. **Then…** Dynamic redirect  
   - **URL:** `concat("https://thepranay.com/teach", http.request.uri.path)`  
     or simply static: `https://thepranay.com/teach/`  
   - **Status:** `301`
4. Deploy

Students can use `https://teach.thepranay.com`; they land on the feedback form.  
Direct path also works: `https://thepranay.com/teach/`

## 5. Share with students

Give them only: **https://teach.thepranay.com**

Do not link it from the main portfolio nav (kept intentional so teaching stays low-profile on the personal site).
