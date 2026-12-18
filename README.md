# Sati's Sweet Centre

React website built with Vite.

```sh
npm install
npm run dev
```

Run `npm run build` to generate the production site in `dist`. Use `npm run preview` to test that build locally. Both the homepage and `menu/index.html` are built as separate pages and can be deployed together to a static host.

The build pre-renders both pages so their content and menu links remain available without JavaScript. The enquiry form needs JavaScript to prepare an SMS; a direct text link is provided as a fallback.

## Details to supply

- Add the founding year and reason for choosing the location to the story in `src/App.jsx` if desired.
- Add the confirmed postcode and opening hours to the Find Us section, map queries and JSON-LD. Add the confirmed price range and website URL to the JSON-LD.
- Add the WhatsApp number and link, verified popular menu items, and genuine customer quotes or a Google rating in `src/App.jsx`.
- The images in `public/images` are AI-generated illustrations, not photos of the business. Replace them with your own optimised WebP photos when available and update the image descriptions in `src/App.jsx`. The samosa image is also used in the welcome section.
- Menu category banners reuse the food images listed in `categoryImages` in `src/App.jsx`; the banners are lazy-loaded.
- Set the Open Graph and Twitter image URLs in both HTML files to an absolute URL on the deployed domain.
