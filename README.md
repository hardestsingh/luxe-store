# LUXE Atelier - Clothing Store (React + Vite)

A premium, responsive fashion e-commerce website built with React.

## How to run it

1. Install Node.js (LTS version) from https://nodejs.org
2. Open a terminal inside this `luxe-store` folder
3. Install the project's packages (only needed once):

   npm install

4. Start the website:

   npm run dev

5. Open the address shown in the terminal (usually http://localhost:5173)

## Other commands

- `npm run build`    Creates a production-ready version in the `dist` folder
- `npm run preview`  Previews that production version on your computer

## Where to change things

- Products, prices, images and currency: `src/data/products.js`
- Colours and fonts: top of `src/styles/base.css` (the `:root` block)
- Payment connection point: `processPayment()` in `src/pages/Checkout.jsx`
- Free shipping limit: `FREE_SHIPPING_THRESHOLD` in `src/data/products.js`
