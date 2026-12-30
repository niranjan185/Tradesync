# TradeSync

A React and Vite frontend for exploring a brokerage website. Visitors can browse product information, compare pricing and find support.

[The router](src/main.jsx) wraps each page with the same navigation and footer. Try `/product`, `/pricing` and `/support`, then enter an unknown URL to check the fallback page. The signup screen is a UI demonstration.

## Run locally

With Node.js and npm installed, run these commands from the repository root.

```sh
npm install
npm run dev
```

Open the local URL printed in the terminal. Run `npm run lint` to check the source and `npm run build` to create a production build.
