# Picasso - The Nail Salon & Academy

Modern, mobile-first, one-page website built for **Picasso - The Nail Salon & Academy** (Jagat Farm, Greater Noida).

**Developer / Maintainer:** Roushan Kumar

## Project Structure

```text
roushan-kumar-picasso-nail-salon/
├── index.html          # Main one-page website & SEO metadata
├── styles.css          # Dusty pink, deep rose & white responsive styles
├── script.js           # Mobile menu, WhatsApp booking form & gallery lightbox
├── assets/             # Salon & nail photography (optimized JPEGs)
│   ├── about-salon.jpg
│   ├── academy-studio.jpg
│   ├── gallery-1.jpg
│   ├── gallery-2.jpg
│   ├── gallery-3.jpg
│   └── gallery-4.jpg
├── .gitignore
└── README.md
```

## Edit & Run in VS Code

1. Open this folder in VS Code:
   ```bash
   code /home/archlinux/roushan-kumar-picasso-nail-salon
   ```
2. Run locally using either:
   - **VS Code Live Server extension** — right-click `index.html` → *Open with Live Server*, **or**
   - **Terminal**:
     ```bash
     python3 -m http.server 8000
     ```
     Then visit `http://localhost:8000`.

## Quick Customization Guide

- **Prices & Durations:** Edit the Services cards in `index.html`.
- **Academy Courses & Fees:** Edit the Academy section in `index.html`.
- **Offers & Salon Timings:** Edit the Offers and Contact sections in `index.html`.
- **Photos:** Replace files inside `assets/` using the exact same filenames (or update paths in `index.html`).
- **WhatsApp Number:** Update `919990120677` in `script.js` (`WHATSAPP_NUMBER`) and the `wa.me` links in `index.html`.
- **Colours & Fonts:** Update CSS variables at the top of `styles.css` (`:root`).

## Push to GitHub

1. Create a new empty repository on [GitHub](https://github.com/new) (for example: `picasso-nail-salon`).
2. Run these commands inside this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial website for Picasso - The Nail Salon & Academy"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```

## Free Live Hosting (GitHub Pages)

1. Go to your GitHub repository → **Settings** → **Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose branch `main` and folder `/ (root)`, then click **Save**.
4. Share the generated live link with your client!
