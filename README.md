# WishCraft — deployable greeting card website

A responsive, static website starter. No build step, database, framework or server required.

## Included
- Premium responsive landing page
- Live card editor (name, message, occasion and four palettes)
- PNG download generated in the browser
- Native share / copy fallback
- Occasion template shortcuts
- Custom-card contact CTA
- Ad placeholder and AdSense integration comment
- Premium and affiliate placeholders
- Privacy and terms starter pages

## Run locally
Open `index.html` in a browser, or run a local static server:

```bash
python -m http.server 8000
```
Then visit http://localhost:8000.

## Deploy free on Cloudflare Pages
1. Create a GitHub repository, for example `wishcraft`.
2. Upload all files in this folder to the repository root.
3. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
4. Select the repository.
5. Framework preset: **None**. Build command: leave empty. Build output directory: `/` (or `.` if the UI asks for a relative directory).
6. Deploy. Cloudflare gives you a `*.pages.dev` URL.
7. Add a custom domain later from the Pages project settings if desired.

You can also use Netlify Drop by uploading the folder contents to Netlify's manual deploy page.

## Before launch — replace these placeholders
Search all files for:
- `YOUR-DOMAIN.com` — replace with your domain and real contact email.
- `YOUR-AFFILIATE-LINK` — replace with a real affiliate URL. Remove the link if you do not have an approved affiliate relationship.
- The AdSense publisher placeholder in `index.html` — after your site is reviewed and approved, replace `ca-pub-XXXXXXXXXXXXXXXX` with your publisher ID and uncomment the script.
- Update privacy/terms with your real business/contact details and applicable legal disclosures.

## Monetization plan
### 1. Google AdSense
The page contains a visual ad placeholder, not a live ad. Apply to AdSense after publishing useful original content, a clear navigation structure, privacy information and contact details. Approval is not guaranteed. After approval, add the AdSense script and an ad unit in the marked location. Follow Google's consent requirements for visitors in applicable regions.

### 2. Premium templates
The premium CTA currently opens an email request. To sell downloadable premium packs or unlock premium templates, integrate a payment provider such as Razorpay or Stripe after creating a merchant account. Add server-side payment verification; never trust a browser-only “payment successful” flag. This static starter has no payment backend.

### 3. Affiliate marketing
Replace the sample affiliate URL with your own approved affiliate link and add a clear disclosure near affiliate recommendations. Do not use generic or unrelated affiliate links.

### 4. Custom card orders
Replace the email placeholders with your real business email. The current CTA opens an email request. Add pricing, delivery time, revision limits and refund policy before accepting orders or payments.

## Important limitations
- This is a complete deployable **starter website**, not a full e-commerce backend.
- Card creation and PNG download work locally in the visitor's browser.
- No accounts, saved cloud projects, checkout, admin dashboard or payment processing are included.
- For production payments, use a backend/serverless function to verify provider webhooks and store orders securely.
- Add a cookie/consent management solution appropriate to your audience before enabling personalized advertising where required.
