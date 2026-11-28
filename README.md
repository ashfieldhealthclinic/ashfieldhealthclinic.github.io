# Ashfield Medical Centre website

Static multi-page site (HTML, CSS, plain JavaScript) for GitHub Pages. No build step, cookies or tracking.

## Update your details
Edit `assets/js/config.js` for phone numbers, email, address, map, opening hours, HotDoc link and Shopify link.
Replace `[Name]` placeholders in `our-team.html`.

## Change the brand colours
All colours are set at the top of `assets/css/styles.css` in the `:root { ... }` block:

| Variable | Colour | Used for |
|---|---|---|
| `--green-900` | `#0B3768` logo navy | Headings, top bar, footer |
| `--green-800` | `#06639C` deep blue | Dark buttons, quick-link bar |
| `--green-700` | `#0874B4` logo blue | Links |
| `--green-600` | `#3A9198` logo teal | Ticks and accents |
| `--clay-600` | `#2B7A80` darker teal | Main "Book online" buttons, labels |
| `--clay-700` | `#1E6E74` | Button hover |

Change a value there and the whole site updates.

## Logo
- `assets/img/logo.svg` – full logo on a white background (use for print, social media, HotDoc profile)
- `assets/img/favicon.svg` – browser tab icon
- The header and footer logos are built into each HTML page.

## Publish on GitHub Pages
1. Upload the contents of this folder (not the folder itself) to the root of a **public** repository.
2. Settings > Pages > Deploy from a branch > `main` / `(root)` > Save.
3. If `.nojekyll` did not upload, create it with Add file > Create new file.

## Compliance
- Do not name, picture or describe medicinal cannabis anywhere on the site or the Shopify store (TGA advertising rules).
- No patient testimonials about clinical care (Ahpra).
- Photography was generated with Microsoft Copilot. Replace with real photos when available.
