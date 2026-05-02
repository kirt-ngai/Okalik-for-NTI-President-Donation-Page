# Eegeesiak Donation Page — Setup Guide

You have 4 files plus QR codes. Here's the order of operations to get this live.

## Files

- `index.html` — the donation page
- `donation-logger.gs` — Google Apps Script for logging $100+ donor info
- `Eegeesiak_Donation_Letter.docx` — the printed letter with QR codes
- `qr-codes/` — folder with all 9 QR code PNGs (master + 8 amounts)

---

## Step 1: Create the Google Sheet (5 min)

1. Go to https://sheets.google.com and create a new blank sheet
2. Rename it "Eegeesiak Donations"
3. In row 1, type these column headers:

   | A | B | C | D | E | F |
   |---|---|---|---|---|---|
   | Timestamp | Name | Address | Email | Amount | User Agent |

4. Click **Extensions** → **Apps Script**
5. Delete the placeholder code, paste in everything from `donation-logger.gs`
6. Click the **disk** icon to save, name the project "Donation Logger"
7. Click **Deploy** → **New Deployment**
8. Click the gear icon next to "Select type", choose **Web app**
9. Settings:
   - Description: `Donor info logger`
   - Execute as: **Me**
   - Who has access: **Anyone** (this is required, the page calls it anonymously)
10. Click **Deploy**, authorize when Google prompts (click "Advanced" → "Go to Donation Logger (unsafe)" — it's your own script, this is normal)
11. Copy the **Web App URL** — looks like `https://script.google.com/macros/s/AKfy.../exec`

## Step 2: Update index.html

Open `index.html` in any text editor. Find this line (near the bottom):

```javascript
const SHEET_WEBHOOK = "PASTE_GOOGLE_APPS_SCRIPT_URL_HERE";
```

Replace with your URL:

```javascript
const SHEET_WEBHOOK = "https://script.google.com/macros/s/AKfy.../exec";
```

Save the file.

## Step 3: Deploy to GitHub Pages (10 min)

1. Go to https://github.com and create a free account if needed
2. Click **New repository**, name it `donate` (or anything you want)
3. Make it **Public**, check "Add a README"
4. Click **Create repository**
5. In the repo, click **Add file** → **Upload files**, drag in `index.html`
6. Commit
7. Click **Settings** → **Pages** (left sidebar)
8. Under "Branch", select `main` and `/ (root)`, click Save
9. Wait 1-2 minutes, your URL appears at the top:
   `https://YOUR-USERNAME.github.io/donate/`

## Step 4: Test it

Open the URL on your phone:

- `https://YOUR-USERNAME.github.io/donate/` → shows $50 by default
- `https://YOUR-USERNAME.github.io/donate/?amount=250` → shows $250 with donor form
- Tap "Copy" buttons, fill the form for $100+, check the Google Sheet

## Step 5: Regenerate QR codes for YOUR URL

The QR codes I generated point to `https://eegeesiak-campaign.github.io/donate/` as a placeholder. Once you have your real URL, send me a message with it and I'll regenerate all 9 QR codes and rebuild the letter.

Or generate them yourself with any free QR generator (like qr-code-generator.com) — make one for each:
- `https://YOUR-URL/` (master, no amount)
- `https://YOUR-URL/?amount=5`
- `https://YOUR-URL/?amount=20`
- `https://YOUR-URL/?amount=50`
- `https://YOUR-URL/?amount=100`
- `https://YOUR-URL/?amount=250`
- `https://YOUR-URL/?amount=500`
- `https://YOUR-URL/?amount=1000`
- `https://YOUR-URL/?amount=2000`

---

## How a donation actually flows

1. Supporter scans QR code on the printed letter → page opens with amount preset
2. Page shows: "$250 — copy this email — open your bank — send"
3. They tap Copy, switch to RBC/CIBC/whatever, paste, send Interac
4. If $100+, they fill name + address on the page → goes to your Google Sheet
5. e-Transfer hits the campaign account (auto-deposit means no security answer needed)
6. You reconcile: match Google Sheet entries to bank entries, file with NTI

## What's still manual

- **Matching Sheet entries to bank deposits** — donors might fill the form before or after sending. Reconcile weekly.
- **Anonymous donors under $100** — they bypass the form entirely, you just see e-Transfers in the bank.
- **$2,000 cap tracking** — sort the Sheet by name, watch for repeat donors approaching the cap.

## Domain swap later

When you get eegeesiak.ca:
- Add a CNAME file to the GitHub repo pointing to your domain
- Update DNS at the registrar
- The QR codes can keep pointing to the GitHub URL (which redirects), or regenerate them
