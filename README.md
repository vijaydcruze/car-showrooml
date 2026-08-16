# 🚗 AutoVista Motors — Car Showroom (Final React Assignment)

A complete, responsive **car showroom web application** built with **React 18 + React Router DOM 6 + Vite**.

AutoVista Motors is a (fictional) premium car showroom on Avinashi Road, Coimbatore. The app
covers the full customer journey: browsing and filtering the inventory, viewing car details,
shortlisting favourites, booking test drives, exploring financing / insurance / maintenance
services, decoding a VIN through a **live external API**, and contacting the showroom.

---

## ✨ Features

| Area | What it does |
| --- | --- |
| **Home** | Hero, brand strip, featured cars, why-us cards, services teaser, animated stats, auto-rotating testimonials, CTA |
| **About** | Company story, values, milestones timeline, team |
| **Inventory** | Search, filter (body type, fuel), sort, pagination — **all synced to the URL** (`useSearchParams`) |
| **Car details** | **Dynamic route** `/inventory/:carId` (`useParams`), specs, features, colours, similar cars |
| **Favourites** | Heart any car → global shortlist persisted in `localStorage` (**useContext + useReducer**) |
| **Services** | **Nested routes** — overview, financing (live EMI calculator), insurance, maintenance, VIN decoder |
| **VIN Decoder** | **Real API integration** with the NHTSA vPIC database — loading, error and success states |
| **Test drive booking** | Fully validated form (name, email, Indian mobile, date, slot…), error messages, success screen with booking reference |
| **Contact** | Contact form with validation, FAQ accordion, info cards + live weather widget (Open-Meteo API) |
| **404** | Friendly catch-all route |

---

## 🧭 Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/inventory` | Inventory (filters in URL) |
| `/inventory/:carId` | Car details (dynamic) |
| `/favorites` | Favourites |
| `/services` | Services overview (nested layout) |
| `/services/financing` | Financing + EMI calculator |
| `/services/insurance` | Insurance plans |
| `/services/maintenance` | Service packages |
| `/services/vin-decoder` | VIN decoder (API) |
| `/book-test-drive` | Test drive booking (`?car=` preselects) |
| `/contact` | Contact (`?subject=` preselects) |
| `*` | 404 |

---

## ⚙️ Running locally

```bash
npm install       # install dependencies
npm run dev       # start dev server (http://localhost:5173)
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

Node 18+ is required.

**Optional smoke test** (checks every page, the API flow and form validation in a headless browser):

```bash
npm i -D playwright && npx playwright install chromium
node scripts/smoke.mjs   # dev server must be running
```

---

## 📚 React concepts demonstrated

| Concept | Where |
| --- | --- |
| Components & props | `CarCard`, `SectionHeading`, `EmptyState`, `FaqItem`, `PageHero`, `StatCounter`… |
| `useState` | Navbar menu, filters, forms, FAQ accordion, EMI calculator |
| Conditional rendering | Loading/error/empty states, form success screens, favourites |
| List rendering | Inventory grid, features, services, testimonials, FAQ |
| Event handling | Forms, sliders, carousel dots, mobile menu |
| `useEffect` | API fetch (`useFetch`), scroll-to-top, title updates, localStorage persistence, navbar scroll, IntersectionObserver |
| `useRef` | Focusing the first invalid form field, carousel/stat animation refs, outside-click detection |
| `useContext` | `FavoritesContext` (navbar badge ↔ cards ↔ favourites page) |
| `useReducer` | Favourites reducer (`toggle`, `clear`) with lazy init from `localStorage` |
| `useId` | FAQ accordion ARIA ids, EMI calculator label ids, mobile menu ARIA |
| Routing & nested routes | `App.jsx` — `/services` layout + child pages via `<Outlet/>` |
| `Link` / `NavLink` | Navbar, cards, services sub-nav (active styles), breadcrumbs |
| `useParams` | `CarDetails` (`/inventory/:carId`) |
| `useSearchParams` | Inventory filters/sort/pagination, `?car=` and `?subject=` preselection |
| `useNavigate` | "Go back" on car details, back-to-inventory after booking |
| API integration | `VinDecoder` (NHTSA vPIC), `Contact` weather widget (Open-Meteo) — both via `useFetch` with loading + error handling |
| Custom hooks | `useFetch`, `usePageTitle`, `useFavorites` |
| Form handling & validation | `TestDrive` + `Contact` — reusable validators in `utils/validators.js` |
| Lazy loading | `React.lazy` + `Suspense` per route in `App.jsx` |

---

## 🚀 Deploying to Netlify

Both files needed for React Router on Netlify are **already included**:
- `public/_redirects` → `/* /index.html 200` (SPA fallback so deep links & refreshes work)
- `netlify.toml` → build command & publish folder

### Option A — Drag & drop (fastest)

1. Run `npm install && npm run build` locally.
2. Go to <https://app.netlify.com/drop>.
3. Drag the **`dist`** folder onto the page. Done — you'll get a URL like
   `https://autovista-motors.netlify.app`.

### Option B — Git + continuous deployment (recommended)

1. Push this folder to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "AutoVista Motors — car showroom React app"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. On Netlify: **Add new site → Import an existing project → GitHub**.
3. Pick the repository. Build settings are read automatically from `netlify.toml`
   (command `npm run build`, publish `dist`). Click **Deploy site**.
4. Every future `git push` redeploys automatically.

> Tip: after deploying, open a deep link (e.g. `https://yoursite.netlify.app/services/financing`)
> to confirm the SPA redirect works.

---

## 🗂 Project structure

```
car-showroom/
├── public/                  # static assets (images, favicon, _redirects)
├── src/
│   ├── components/
│   │   ├── layout/          # Navbar, Footer, Layout (shared shell)
│   │   └── ui/              # CarCard, SectionHeading, Spinner, FaqItem, Icons…
│   ├── context/             # FavoritesContext (Context + useReducer)
│   ├── data/                # cars.js mock catalogue + lookups
│   ├── hooks/               # useFetch, usePageTitle
│   ├── pages/               # route-level pages
│   │   └── services/        # nested services pages + ServicesLayout
│   ├── styles/              # base.css, components.css, pages.css
│   ├── utils/               # format.js, validators.js, imageFallback.js
│   ├── App.jsx              # routing tree
│   └── main.jsx             # entry point
├── scripts/smoke.mjs        # optional automated QA script
├── netlify.toml             # Netlify build config
└── index.html
```

---

*Built as a learning project — all brands, models, prices and people shown are illustrative.*
