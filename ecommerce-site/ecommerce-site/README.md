# Lumen — Vanilla HTML/CSS/JS E-commerce Demo

A fully working e-commerce site built with **only HTML, CSS and JavaScript** —
no frameworks, no build step. Includes full integration with
[payment.network](https://ranvijay.capricorn.online/payment.network/how-to-integrate)
following all four steps of the integration guide.

## Project structure

```
ecommerce-site/
├── index.html           # Home — product listings
├── product.html         # Product detail page (?id=xxx)
├── cart.html            # Cart with totals
├── checkout.html        # Checkout form + payment.network overlays
├── confirmation.html    # Order confirmation
├── css/
│   └── styles.css       # All styles (design system + overlays)
└── js/
    ├── products.js      # Dummy product catalog
    ├── common.js        # Cart store (localStorage), header, toasts, formatINR
    ├── home.js          # Renders product grid
    ├── product.js       # Renders product detail
    ├── cart.js          # Renders cart + qty controls
    ├── checkout.js      # ⭐ payment.network integration (Steps 3 & 4)
    └── confirmation.js  # Renders order confirmation
```

## How to run

Just open `index.html` in your browser — that's it.
For the payment integration to work you need a local web server with a
**whitelisted hostname**, because the SDK validates the origin:

```bash
# Any of these work:
python3 -m http.server 8000
npx serve
```

Then visit `http://localhost:8000`.

## Setting up payment.network

1. Go to **Company → Domains & Scripts** in the payment.network dashboard.
2. Add your hostname (e.g. `localhost`, or `shop.example.com` in production).
3. Copy the auto-generated `<script>` tag — it looks like:
   ```
   <script src="https://ranvijay.capricorn.online/payment.network/pn-embed/<YOUR_TOKEN>.js" async></script>
   ```
4. Open `checkout.html` and replace `YOUR_TOKEN` in the script src with your
   real token. The `crossorigin="anonymous"` attribute is already in place.

That's it — the **Pay** button on the checkout page will now open the gateway
selector overlay, route to the chosen gateway, and show the receipt iframe on
success / failure card on failure.

## Where the integration lives

| Guide step | Location |
|---|---|
| **Step 2** — script tag (`crossorigin="anonymous"`) | `checkout.html` `<head>` |
| **Step 2** — three overlay containers | bottom of `checkout.html` |
| **Step 2** — overlay CSS | `css/styles.css` (search for `.pn-overlay`) |
| **Step 3** — checkout form | `checkout.html` |
| **Step 3** — Pay button + JS wiring | `js/checkout.js` (`initiatePayment` + `message` listener) |
| **Step 4** — `onSuccess` / `onFailure` / `onCancel` / `onStatusUpdate` / `onFailover` | `js/checkout.js` (passed to `PaymentNetwork.open`) |
| **Step 4** — PayU/Stripe redirect-return | `js/checkout.js` (`checkRedirectReturn`) |

Every callback **logs to the browser console** so you can watch the full flow
during testing.

## Testing the flow

1. Open `index.html`, browse products, click **Add to Cart**.
2. Go to **Cart**, then **Checkout**.
3. Fill in name + email (required by the SDK).
4. Click **Pay** — the gateway selector iframe opens.
5. Pick a method (UPI / Card / Net Banking) — the SDK takes over.
6. On success you'll see the receipt iframe and then the
   `confirmation.html` page. On failure you'll see the failure card.

Open DevTools → Console to see every status update and callback fire.
