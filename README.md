# Porsche Sports Car Collection

Independent interactive showcase of the Porsche 911 Carrera, 911 GT3 RS, 718 Cayman GT4 RS, 911 Turbo S and 918 Spyder. All automotive artwork was generated with ImageGen. The illustrations and paint combinations are conceptual.

[Open the live website](https://porsche-sports-collection.vercel.app)

![911 Carrera homepage](public/preview.jpg)

## Explore the collection

- Compare five models side by side and open the detail photographs to explore the cockpit, wheels and aerodynamics.
- Try 30 paint and wheel combinations. Save a build on the current device, copy its URL or download a PDF specification sheet.
- Navigate by touch, mouse or keyboard. The interface respects reduced motion and reduced transparency preferences.

Built with React, TypeScript, Vite, Tailwind CSS, GSAP and jsPDF. This independent portfolio project is unaffiliated with Porsche AG.

## Run locally

Use Node 24 and npm. In this folder run `npm ci` and `npm run dev`. For a production preview run `npm run build` and `npm run preview`. After building, the dist folder can also be served directly over HTTP with `python -m http.server 4173 --directory dist` at http://localhost:4173.

## Publish

Run `npx vercel login` and `npx vercel deploy --prod` from this folder. Select Vite and the dist output folder. Vercel supplies the production hostname. For a custom domain set VITE_SITE_URL to the HTTPS origin without a trailing slash and rebuild.

## Interaction

Use the Models menu or the circular arrows to switch models. The gallery supports swipe, arrow keys, zoom and Escape. The studio saves one build per model on this browser. Shared URLs encode the model and a build index from 0 to 5. Even indices select the original wheel finish and odd indices the alternate. No data is sent to a dealer.

## Specifications

European cars, standard acceleration figures. See [Carrera technical data](https://download.newsroom.porsche.com/dam/jcr%3A7f3751ae-477c-48a5-b087-31f4fde1c124/pag-911-carrera-en.pdf.PDF) and [GT3 RS technical data](https://newsroom.porsche.com/dam/jcr%3A1d390f77-93c3-49c0-89c7-634f5f02b26a/S22_3515_en.pdf).


The additional specifications are based on Porsche published figures for the [718 Cayman GT4 RS](https://newsroom.porsche.com/dam/jcr%3A025790c8-dd18-4c32-a87f-eeaaa9c09113/PAG-718-cayman-gt4-rs-EN.pdf), [2020 911 Turbo S](https://newsroom.porsche.com/en/2020/products/porsche-new-911-turbo-s-coupe-cabriolet-top-of-the-range-premiere-20110.html) and [918 Spyder](https://newsroom.porsche.com/en/press-kits/Porsche-Museum/Porsche-918-Spyder.html).

On Windows with Node.js installed, double-click Preview.cmd to serve the included production build. Close any existing server on port 4173 before launching.


