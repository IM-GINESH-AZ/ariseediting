# IM GINESH AZ — deployable website

## Included
- Responsive single-page website with a dark, clean, glowing-blue UI.
- Background video layer.
- Order request form configured to send submissions to **zgk.business@gmail.com** through FormSubmit.
- Mobile-friendly layout and basic form validation.

## Add your background video
1. Put your video file in this folder.
2. Rename it to `background.mp4`.
3. Keep it next to `index.html`.
4. Optional: add a `poster.jpg` image for the video loading state.

The video is muted, autoplaying, looping and plays inline. Browsers may block autoplay if the video is not muted.

## Enable order emails (important)
The form posts to `https://formsubmit.co/zgk.business@gmail.com`.
1. Deploy the site and submit one test order using an email address you control.
2. FormSubmit will send an activation/confirmation email to `zgk.business@gmail.com`.
3. Open that inbox and approve the activation request.
4. Submit another test order and confirm it arrives.

FormSubmit is a third-party form relay. Its availability and email delivery are not controlled by this website. Do not publish sensitive personal information in the form. If you later move to a custom backend, replace the form action with your own secure endpoint.

## Deploy
Upload the contents of this folder to any static hosting provider such as Netlify, Cloudflare Pages, or GitHub Pages. Keep `index.html`, `styles.css`, `script.js`, and `background.mp4` in the same published directory.

## Customize
- Channel title and YouTube link are in `index.html`.
- Services and form choices are in the order section of `index.html`.
- Colors and layout are in `styles.css`.
