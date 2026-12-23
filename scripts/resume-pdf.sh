#!/bin/sh
# Prints /resume to public/pranay-sanghvi-resume.pdf using its print styles.
# Start the dev server first, then: npm run resume:pdf [url]
set -e
URL="${1:-http://localhost:3000/resume/}"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
curl -sf -o /dev/null "$URL" || { echo "Nothing is running at $URL"; exit 1; }
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=8000 \
  --print-to-pdf="$(dirname "$0")/../public/pranay-sanghvi-resume.pdf" "$URL"
