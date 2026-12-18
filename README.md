# Sati's Sweet Centre

React website built with Vite.

```sh
npm install
npm run dev
```

Run `npm run build` to generate the production site in `dist`. Use `npm run preview` to test that build locally. Both the homepage and `menu/index.html` are built as separate pages and can be deployed together to a static host.

The build pre-renders both pages so their content and menu links remain available without JavaScript. The enquiry form needs JavaScript to prepare an SMS; a direct text link is provided as a fallback.

## Details to supply

- Replace the bracketed story details in `src/App.jsx` with the founder, founding story and year, signature recipes, location choice and points of pride.
- Add the confirmed postcode and opening hours to the Find Us section, map queries and JSON-LD. Add the confirmed price range and website URL to the JSON-LD.
- Add the WhatsApp number and link, verified popular menu items, and genuine customer quotes or a Google rating in `src/App.jsx`.
- Place your photos in `public/images`: `hero.jpg`, `story.jpg`, and `menu-samosa.jpg`, `menu-papri-chaat.jpg`, `menu-chole-bhature.jpg`, `menu-aloo-paratha.jpg`, `menu-jalebi.jpg`, `menu-rasmalai.jpg`, `menu-mango-lassi.jpg` and `menu-paneer-pakora.jpg`. The samosa slot is also used in the welcome section. Until supplied, the original hero image remains as a fallback and other slots have a plain background. Update the image descriptions to match the actual photos.
- Resize and optimise the supplied photos for the web (prefer WebP when replacing the JPEG slots; update their paths in `src/App.jsx` and `styles.css`). Set the Open Graph and Twitter image URLs in both HTML files to an absolute URL on the deployed domain.
