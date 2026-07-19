# Eco Serve commerce checkout

The existing branded storefront remains in `index.html`. Orders now use the first-party `checkout.html` flow and the Express API in `server/src`—not WhatsApp.

## Local setup

1. Copy `.env.example` to `.env` and set a strong JWT secret and MongoDB URI.
2. Run `npm install`.
3. Run `npm run dev`.
4. Serve the frontend over HTTP (for example VS Code Live Server at `http://127.0.0.1:5500`).

Cash on Delivery works after MongoDB is connected. Online payments remain unavailable until valid Razorpay credentials are supplied. The server recalculates every price, GST, discount, delivery charge and stock constraint; it never trusts browser totals. It creates online orders only after HMAC signature verification.

Before deployment, configure HTTPS, production CORS origins, MongoDB Atlas network rules, Razorpay webhooks, provider-specific email/SMS workers, authentication, and secrets in Railway/Render—not in source control.

## AI shopping assistant

Set `OPENAI_API_KEY` and optionally `OPENAI_MODEL` in `.env`. The browser calls `POST /api/ai/chat`; the API key and system prompt never ship to the browser. The endpoint injects the current server catalogue, limits input/history sizes, rate-limits requests, and returns a concise product-grounded response. When the API is not configured or temporarily unavailable, the existing catalogue-aware local assistant remains available.

## Smart search and recommendations

The storefront performs instant debounced fuzzy matching with typo tolerance, English/Hindi aliases, synonyms, verified capacity/material filters and weighted ranking. Search, click and cart events are stored locally for immediate personalization and sent anonymously to `/api/search/events` when the API is available. Admin analytics are exposed through the protected `/api/admin/search-analytics` endpoint. Recommendation rails use recent views, wishlist/cart signals, category affinity, rating, availability and catalogue popularity. Image search is deliberately marked future-ready until a vision service is configured; it does not guess a match.
