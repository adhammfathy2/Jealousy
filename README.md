# JEALOUSY — Luxury Streetwear Brand

> *Wear Your Desire*

A full-stack local brand website built with **Node.js / Express** (backend) and **vanilla HTML, CSS & JavaScript** (frontend).

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start the server
npm start

# Or with auto-reload (Node 18+)
npm run dev
```

Then open **http://localhost:3000** in your browser.

---

## 📁 Project Structure

```
jealousy/
├── server/
│   ├── server.js              # Express server entry
│   ├── routes/
│   │   ├── products.js        # GET products (filter by category/featured)
│   │   ├── contact.js         # POST/GET contact messages
│   │   └── newsletter.js      # POST/GET newsletter subscribers
│   └── data/
│       ├── products.json      # Product catalog
│       ├── messages.json      # Contact form submissions (auto-created)
│       └── subscribers.json   # Newsletter signups (auto-created)
├── public/
│   ├── index.html             # Main HTML page
│   ├── css/style.css          # All styles
│   ├── js/main.js             # Client-side logic
│   └── images/                # Local images (optional)
├── package.json
└── README.md
```

---

## 🔌 API Endpoints

| Method | Endpoint                   | Description                      |
|--------|----------------------------|----------------------------------|
| GET    | `/api/products`            | List all products                |
| GET    | `/api/products?category=x` | Filter by category               |
| GET    | `/api/products?featured=true` | Featured products only        |
| GET    | `/api/products/:id`        | Single product by ID             |
| GET    | `/api/products/categories/list` | List all categories         |
| POST   | `/api/contact`             | Submit a contact message         |
| GET    | `/api/contact`             | List all messages (admin)        |
| POST   | `/api/newsletter`          | Subscribe to newsletter          |
| GET    | `/api/newsletter`          | List all subscribers (admin)     |
| GET    | `/api/health`              | Health check                     |

---

## 🎨 Features

- **Hero** — Full-screen animated landing with parallax zoom
- **About** — Brand story with stats
- **Collection** — Dynamic product grid with category filters
- **Quick View Modal** — Product details, size selector, add-to-bag
- **Lookbook** — Visual gallery grid
- **Newsletter** — Email subscription with backend storage
- **Contact** — Form with validation and backend persistence
- **Responsive** — Fully mobile-optimized
- **Security** — Helmet, CORS, rate limiting

---

## License

© 2026 Jealousy. All rights reserved.
