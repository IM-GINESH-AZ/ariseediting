# IM GINESH AZ — website + email order backend

This version removes FormSubmit. Order requests are emailed to **zgk.business@gmail.com** by a Google Apps Script Web App using Google's MailApp service.

## 1. Create the email endpoint (one-time setup)

You need to sign in to the Google account that can send mail for `zgk.business@gmail.com`.

1. Open **https://script.google.com/** and create a **New project**.
2. Delete the starter code and paste the complete contents of `Code.gs` from this folder.
3. Save the project (for example, name it `IM GINESH AZ Orders`).
4. Click **Deploy → New deployment**.
5. Click the gear icon / Select type and choose **Web app**.
6. Set **Execute as** to **Me**.
7. Set **Who has access** to **Anyone** (the website visitors must be able to submit without signing in).
8. Click **Deploy**, review the permissions, and authorize the script to send email.
9. Copy the Web app URL. It should look like `https://script.google.com/macros/s/.../exec`.

Google may show an authorization warning during first deployment. Only authorize the script you created and reviewed.

## 2. Connect the website

1. Open `script.js`.
2. Find `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE`.
3. Replace the entire placeholder string with the Web app URL you copied. Keep the quotation marks.
4. Save `script.js`.

Example (use your own real deployment URL):
`const ORDER_ENDPOINT = "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec";`

## 3. Test the form

1. Deploy the updated website.
2. Submit a test order with a valid email address.
3. Check the inbox and spam folder for **zgk.business@gmail.com**.
4. If you change `Code.gs` later, use **Deploy → Manage deployments → Edit → New version → Deploy**.

## Important notes

- This does not use FormSubmit.
- Google Apps Script sends the email from the Google account that owns/authorizes the script. Make sure that is the account you want to use.
- The browser cannot read the response from Google's cross-origin endpoint in this simple static setup, so the page shows a submission confirmation after the request is handed off. Always perform a real test and check the inbox before accepting paid orders.
- The website is not a payment processor. Confirm price and availability with the customer by email.
- The endpoint is public so visitors can submit. The script includes basic required-field validation and a hidden honeypot field, but it is not intended for high-volume or sensitive submissions.

## Background video

Put your video in this folder and name it `background.mp4`. Keep it next to `index.html`. Optionally add `poster.jpg` for the loading state.

## Deploy the website

Upload `index.html`, `styles.css`, `script.js`, and `background.mp4` (if used) to your static host, such as Netlify, Cloudflare Pages, or GitHub Pages. Keep the `Code.gs` file private or in your Apps Script project; it does not need to be uploaded with the public website.

## Customize

- Channel name and YouTube link: `index.html`
- Services and form options: order section in `index.html`
- Colors and layout: `styles.css`
