# AVI Polypet Private Limited – Official Business Website

Professional catalog website and admin dashboard for **AVI Polypet Private Limited**, a PET jar, PET bottle, and plastic food-packaging manufacturer and wholesaler in Patna, Bihar.

The public catalog is driven by JSON files and REST APIs. Product changes made in the admin panel appear on the website without rebuilding the React app.

## Company

- **CIN:** U26990BR2022PTC060840
- **Incorporated:** 30 November 2022
- **Directors:** Priyadarshani Alok and Alok Kumar Sinha
- **Phone:** 082100 35866
- **Email:** avipolypetpatna@gmail.com / avipolypet@gmail.com
- **Address:** Girls Hostel, R.P.G Colony, Behind Krishna Niketan, Jakariyapur, Patna, Bihar – 800007

## Stack

- **Frontend:** React, Vite, React Router, Axios, Tailwind CSS, Lucide React
- **Backend:** Node.js, Express, JWT HTTP-only cookies, Multer, Helmet
- **Storage:** JSON files only (no database)
- **Images:** `backend/uploads/products/`

## Project structure

```text
avi-polypet/
├── backend/
│   ├── config/admin.json
│   ├── data/
│   ├── uploads/products/
│   ├── routes/
│   ├── middleware/
│   ├── controllers/
│   ├── utils/jsonStorage.js
│   ├── scripts/setup-admin.js
│   └── server.js
├── frontend/
│   └── src/
└── README.md
```

## Prerequisites

- Node.js 18 or later
- npm

## Setup

```bash
# Backend
cd backend
cp .env.example .env
npm install
npm run setup-admin
npm run dev

# Frontend (second terminal)
cd frontend
npm install
npm run dev
```

- Public website: [http://localhost:5173](http://localhost:5173)
- Admin login: [http://localhost:5173/admin/login](http://localhost:5173/admin/login)
- API: [http://localhost:5050/api/health](http://localhost:5050/api/health)

Port `5050` is the default because macOS AirPlay Receiver often occupies port `5000`.

Vite proxies `/api` and `/uploads` to the backend during development.

## Initial admin account

`npm run setup-admin` writes a bcrypt hash to `backend/config/admin.json`. The default local credentials from `.env.example` are:

- **Username:** `Atul`
- **Password:** `Golu@511996`

Change `ADMIN_PASSWORD` and `JWT_SECRET` before any public deployment, then run `npm run setup-admin` again. Never store a plaintext password in `admin.json`.

To set a custom password:

```bash
cd backend
ADMIN_USERNAME=Atul ADMIN_PASSWORD="YourStrongPassword" npm run setup-admin
```

## Demonstration catalog data

Sample products, prices, ratings, and photographs are **demonstration data**. They are labelled on the website and are not actual AVI Polypet product photographs or verified customer reviews. Replace them from the admin panel with real product information and photographs.

One sample product (`PET016`) is disabled so you can confirm that disabled products stay hidden from the public catalog.

## Admin features

- Login / logout with HTTP-only JWT cookie
- Dashboard statistics
- Product create, edit, delete
- Enable / disable without deleting data or images
- Featured flag
- Multiple image upload, preview, and delete
- Category management
- Enquiry inbox
- Website settings

## Public features

- Home, About, Products, Why Choose Us, Contact
- Search, category filter, and price sorting
- Product detail gallery and WhatsApp enquiry (`8210035866`)
- Contact form saved to `backend/data/enquiries.json`
- Floating WhatsApp button

## API overview

| Method | Endpoint | Auth |
|---|---|---|
| POST | `/api/admin/login` | Public |
| POST | `/api/admin/logout` | Public |
| GET | `/api/admin/me` | Admin |
| GET | `/api/products` | Public |
| GET | `/api/products/featured` | Public |
| GET | `/api/products/:slug` | Public |
| GET/POST/PUT/PATCH/DELETE | `/api/admin/products...` | Admin |
| POST/DELETE | `/api/admin/products/:id/images...` | Admin |
| GET | `/api/categories` | Public |
| POST/PUT/DELETE | `/api/admin/categories...` | Admin |
| GET | `/api/settings` | Public |
| PUT | `/api/admin/settings` | Admin |
| POST | `/api/enquiries` | Public |
| GET | `/api/admin/enquiries` | Admin |

## Production build

```bash
cd frontend
npm run build

cd ../backend
NODE_ENV=production npm start
```

When `frontend/dist` exists, the backend serves the built React app and the JSON APIs from the same Node process.

Set these production environment variables:

- `NODE_ENV=production`
- `JWT_SECRET` – long random value
- `FRONTEND_ORIGINS` – public site origins, for example `http://13.200.235.32,https://avipolypet.in,https://www.avipolypet.in`
- `PORT`

Use HTTPS in production so the admin cookie can be marked `Secure`.

## Security notes

- Passwords are hashed with bcrypt
- Admin APIs require a valid JWT
- Login is rate limited
- Uploads accept JPG, JPEG, PNG, and WEBP only, with a size limit
- Image filenames are generated uniquely
- Helmet sets secure HTTP headers
- CORS is restricted to configured frontend origins
- `backend/config/admin.json` is never served as a static file
- JSON writes go through `backend/utils/jsonStorage.js` with atomic temp-file rename

## JSON files

- `backend/config/admin.json` – admin username and password hash
- `backend/data/products.json` – catalog
- `backend/data/categories.json` – categories
- `backend/data/settings.json` – company and website settings
- `backend/data/enquiries.json` – contact enquiries

If a JSON file is missing, the backend creates it with defaults. Malformed files are backed up as `*.corrupt.json` and replaced with defaults.
