# Ashfield Medical Centre website

A static, multi-page website (HTML, CSS and plain JavaScript) ready to host on GitHub Pages. It has no build step, frameworks, cookies or tracking.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home: hero, quick actions, services overview, GP + pharmacy, allied health, new patients, hours |
| `services.html` | GP services (general practice, chronic disease, preventative, women's, men's, minor procedures) with live search |
| `allied-health.html` | Physio, podiatry, dietetics, psychology, EP, diabetes education, audiology, OT |
| `pharmacy.html` | Ashfield Community Chemist services, GP + pharmacy workflow, hours, Shopify link |
| `dispensary.html` | Specialised prescription dispensing (see compliance notes) and Shopify link |
| `our-team.html` | GPs, nurses, pharmacy and allied health profiles |
| `patient-information.html` | New patients, fees and billing, telehealth, results, privacy, FAQ |
| `book.html` | HotDoc booking (embedded widget or button) |
| `contact.html` | Address, map, hours, parking, emergency numbers |
| `privacy.html` | Privacy policy |
| `404.html` | Not-found page |

## 1. Update your details (one file)

Edit **`assets/js/config.js`**. Phone numbers, email, address, map, opening hours, HotDoc link and Shopify link all update across every page.

Also replace these placeholders directly in the HTML:
- `our-team.html`: practitioner names, qualifications, interests and languages (`[Name]`)
- `sitemap.xml` and `robots.txt`: replace `https://www.ashfieldmedical.com.au/` with your real URL
- The HTML files also contain fallback text matching the config defaults (shown if JavaScript is off). Search and replace `(08) 9000 0000`, `[Street address]` and the email address across all files before going live.

## 2. Connect HotDoc

1. In `config.js`, set `hotdoc.clinicUrl` to your clinic's public HotDoc page. All "Book online" buttons on `book.html` use it.
2. If HotDoc gives you a booking-widget URL, put it in `hotdoc.embedUrl`. The booking page will then show the widget inline. Leave it blank to show buttons only.
3. If HotDoc provides a script-based widget instead of a URL, add its domain to the `Content-Security-Policy` meta tag (`script-src` / `frame-src`) in each HTML file.

## 3. Connect Shopify

Set `shopUrl` in `config.js`. Links on the Pharmacy and Dispensary pages open the store in a new tab.

## 4. Publish on GitHub Pages

1. Create a repository and upload **the contents of this folder** (including the hidden `.nojekyll` file) to the root of the `main` branch.
2. Go to **Settings → Pages → Build and deployment**. Set **Source** to *Deploy from a branch*, branch `main`, folder `/ (root)`. Save.
3. The site will be live at `https://<username>.github.io/<repo>/` within a few minutes.
4. Custom domain: in **Settings → Pages → Custom domain**, enter your domain and tick **Enforce HTTPS**. Then add the DNS records GitHub shows you with your domain registrar.

Note: GitHub Pages on a free account requires a **public** repository. A private repository needs GitHub Pro, Team or Enterprise.

## 5. Preview locally

```bash
cd path/to/this/folder
python -m http.server 8000
```
Open http://localhost:8000. Press Ctrl+C to stop the server.

## Compliance notes (read before going live)

- **Medicinal cannabis advertising.** The TGA prohibits advertising prescription medicines, including medicinal cannabis, to the public. This includes indirect references such as "plant medicine", cannabis imagery or names in logos, listing conditions it may treat, and promoting a health service as a way to get a prescription. `dispensary.html` is deliberately generic for this reason. Do not add product names, strains, conditions, leaf imagery or wording like "plant-based" / "holistic medicine" without legal advice. The same rules apply to the Shopify store and social media.
- **Ahpra advertising.** Do not add patient testimonials or reviews about clinical care, guarantees of outcomes, or terms like "best" or "leading". Make sure fee and bulk-billing statements on `patient-information.html` match your actual billing policy.
- **Privacy.** The site collects no health information. Keep it that way: do not add contact forms that ask for symptoms or medical details.
- Have a health-law adviser review the final content.

## Image credit

Photography in this site was generated with Microsoft Copilot. Replace it with real photos of your clinic and team when available (keep the same file names in `assets/img/`, at about 1536 × 1024 px, WebP format).
