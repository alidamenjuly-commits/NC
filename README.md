# Modern NC Furniture website

Plain HTML, CSS and JavaScript, plus 3 small Vercel Functions for the admin page.

## Pages
- `/` – home page (3D sofa, collection, room playground)
- `/p/<id>` – one page per piece, e.g. `/p/dune`. Use these as the links in ads.
- `/admin` – admin dashboard to change photos, names, prices and descriptions.

## First-time setup on Vercel (about 10 minutes)
1. Sign in at vercel.com, go to vercel.com/drop and drop this zip. Name the project and press Deploy.
   (Signing in first matters: without an account Vercel only deploys static files, and the admin needs functions.)
2. In the Vercel dashboard open **Storage → Create → Blob**. Choose **Public** access (it can't be changed later),
   pick a region near Lebanon (e.g. Frankfurt), then **Connect to Project** and choose this project.
3. Open the project's **Settings → Environment Variables** and add `ADMIN_PASSWORD` with a strong password.
4. Open **Deployments**, click the three dots on the latest one and choose **Redeploy** so the new settings apply.
5. Go to `https://your-site.vercel.app/admin`, log in, change something and press **Publish changes**.

Until step 2–4 are done, the site still works and shows the built-in photos from `/media`.

## Things to edit in code
- `js/config.js` → WhatsApp number (`PHONE`), Meta Pixel ID for ads (`META_PIXEL_ID`), and the default pieces.
- The 3D sofa → replace `models/sofa.glb` with your own model and remove the credit line in the footer of `index.html`.

## Updating the code later
Open the project in the Vercel dashboard and drop the new folder onto it. Photos and text saved from /admin are kept.

## Libraries included (in /vendor)
three.js r180 (MIT), GSAP 3 + ScrollTrigger, Lenis (MIT). The functions use @vercel/blob.
# NC
