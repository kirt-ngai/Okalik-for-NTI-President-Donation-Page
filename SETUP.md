# Okalik Eegeesiak Donation Page — Setup Guide

Use this guide to publish the donation page and connect donor records.

## Files

- `index.html` - the donation page
- `donation-logger.gs` - Google Apps Script for logging donor info for contributions of $100+
- `qr-codes/` - QR code PNGs for the page and preset donation amounts

---

## Step 1: Create the Google Sheet (5 min)

1. Go to https://sheets.google.com and create a new blank sheet
2. Rename it "Eegeesiak Donations"
3. In row 1, type these column headers:

   | A | B | C | D | E | F | G | H | I | J |
   |---|---|---|---|---|---|---|---|---|---|
   | Timestamp | Name | Address | Email | Phone | Amount | Payment Method | Confirmation Code | Page URL | User Agent |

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

If this value is left as the placeholder, the page still works for Interac e-Transfer instructions, but the donor form opens an email draft instead of logging directly to the Google Sheet.

## Step 3: Deploy to GitHub Pages (10 min)

1. GitHub repository: `https://github.com/kirt-ngai/Okalik-for-NTI-President-Donation-Page`
2. Push this project to the `main` branch
3. Click **Settings** -> **Pages**
4. Under "Build and deployment", choose **Deploy from a branch**
5. Under "Branch", select `main` and `/ (root)`, then click **Save**
6. Wait 1-2 minutes, your URL appears at the top:
   `https://kirt-ngai.github.io/Okalik-for-NTI-President-Donation-Page/`

## Step 4: Test it

Open the URL on your phone:

- `https://kirt-ngai.github.io/Okalik-for-NTI-President-Donation-Page/` -> shows $50 by default
- `https://kirt-ngai.github.io/Okalik-for-NTI-President-Donation-Page/?amount=250` -> shows $250 with donor form
- Tap copy buttons, send a small test Interac if appropriate, fill the form for $100+, and check the Google Sheet

## Step 5: Regenerate QR codes for YOUR URL

The QR codes in `qr-codes/` have been regenerated for:
`https://kirt-ngai.github.io/Okalik-for-NTI-President-Donation-Page/`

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
2. Page shows the selected amount, campaign e-Transfer email, and security answer if required
3. They tap Copy, switch to their bank app or online banking, paste, and send the Interac e-Transfer
4. If $100+, they fill name and mailing address on the page -> goes to your Google Sheet, or opens an email fallback if the webhook is not connected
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
