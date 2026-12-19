# ThumbCraft

**ThumbCraft** is a full-stack AI YouTube thumbnail generator built for creators who want click-worthy, high-contrast thumbnails in seconds—without spending hours in design software.

Describe your video title, choose an aspect ratio, pick a visual style and color scheme, and ThumbCraft uses **Google Gemini** to generate the image, stores it in **Cloudinary**, saves metadata in **MongoDB**, and lets you preview it in a realistic YouTube feed layout.

---

## Key Features

- **AI Thumbnail Generation** — Generates tailored thumbnails from a video title and optional extra prompt using `@google/genai` (`gemini-3-pro-image-preview`).
- **Customization Controls**
  - **Aspect Ratios:** `16:9` (YouTube), `1:1` (Square), `9:16` (Shorts/Reels)
  - **Visual Styles:** `Bold & Graphic`, `Tech/Futuristic`, `Minimalist`, `Photorealistic`, `Illustrated`
  - **Color Schemes:** `vibrant`, `sunset`, `forest`, `neon`, `purple`, `monochrome`, `ocean`, `pastel`
- **YouTube Preview Mode** — Inspect how generated thumbnails look in a feed context before publishing (`/preview`).
- **Authentication & Sessions** — Secure signup/login/logout powered by `bcrypt` password hashing and `express-session` persisted in MongoDB via `connect-mongo` (`thumbcraft.sid` HTTP-only cookie).
- **Personal Generation Library** — View, revisit, and delete previously generated thumbnails under **My Generations**.
- **Complete Site Pages** — Includes dedicated **Home**, **Generate**, **My Generations**, **Preview**, **About**, **Contact**, and **Login** pages.

---

## How It Works

```mermaid
flowchart LR
    U[User / Browser] -->|React + Vite| C[Client App]
    C -->|Axios withCredentials| S[Express 5 API]
    S -->|Session & Metadata| DB[(MongoDB Atlas)]
    S -->|Image Prompt| G[Google Gemini API]
    G -->|Base64 Image| S
    S -->|Upload & Secure URL| CL[Cloudinary]
    CL -->|image_url| S
    S -->|JSON Response| C
```

### End-to-End Thumbnail Generation Flow

1. **Authenticate:** The user signs up or logs in via `/api/auth/register` or `/api/auth/login`. The Express server creates a session in the MongoDB `sessions` collection and sets an HTTP-only cookie (`thumbcraft.sid`).
2. **Configure Thumbnail:** On `/generate`, the user enters a title (up to 100 characters), selects an aspect ratio, style, color scheme, and optionally adds extra prompt details.
3. **Create Pending Record:** `POST /api/thumbnail/generate` validates the session (`protect` middleware) and creates a `Thumbnail` document in MongoDB with `isGenerating: true`.
4. **Prompt Construction & AI Call:** The backend combines the selected style preset, color palette description, title, and optional user prompt into a detailed prompt and calls Google Gemini (`gemini-3-pro-image-preview`) with `responseModalities: ["IMAGE"]`.
5. **Upload & Persist:** The returned Base64 image is written temporarily to `server/images/`, uploaded to **Cloudinary**, and its `secure_url` is saved to the MongoDB document (`isGenerating: false`). The temporary local file is deleted immediately after upload.
6. **Display & Preview:** The client navigates to `/generate/:id` where the user can inspect the generated image, preview it on `/preview`, or manage it later from `/my-generations`.
7. **Error Safety:** If generation fails at any step, the `catch` block marks `isGenerating: false` so the record is not stuck in a loading state, and returns a JSON error message.

---

## Tech Stack

### Frontend (`client/`)
- **React 19** + **TypeScript** + **Vite 7**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM v7** for client-side routing
- **Axios** (configured with `withCredentials: true` for session cookies)
- **Framer Motion (`motion/react`)** & **Lenis** for smooth animations and scrolling
- **Lucide React** for icons & **React Hot Toast** for notifications

### Backend (`server/`)
- **Node.js** + **Express 5** + **TypeScript** (`tsx`)
- **MongoDB** + **Mongoose 9** for users, thumbnails, and session storage
- **express-session** + **connect-mongo** + **bcrypt** for authentication
- **Google GenAI SDK (`@google/genai`)** for image generation
- **Cloudinary** for image hosting & delivery
- **CORS** + **dotenv**

---

## Project Structure

```text
ThumbCraft/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/              # Images, logo, style/color presets, types
│   │   ├── components/          # Navbar, Footer, Login, PreviewPanel, selectors
│   │   ├── congfigs/api.ts      # Axios instance (baseURL + withCredentials)
│   │   ├── context/AuthContext.tsx
│   │   ├── data/                # features, footer, navlinks, pricing data
│   │   ├── pages/               # HomePage, Generate, MyGenerations, YtPreview, About, Contact
│   │   ├── sections/            # HeroSection, FeaturesSection, PricingSection, CTASection
│   │   ├── App.tsx              # Route definitions
│   │   └── globals.css          # Tailwind v4 + Poppins font & animations
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.ts
├── server/
│   ├── config/
│   │   ├── ai.ts                # GoogleGenAI client
│   │   └── db.ts                # MongoDB connection
│   ├── controllers/
│   │   ├── AuthControllers.ts   # Register, login, verify, logout
│   │   ├── ThumbnailController.ts # AI generation + Cloudinary upload + delete
│   │   └── UserController.ts    # Fetch user thumbnails / single thumbnail
│   ├── middlewares/auth.ts      # Session auth guard
│   ├── models/                  # User & Thumbnail Mongoose schemas
│   ├── routes/                  # AuthRoutes, ThumbnailRoutes, UserRoutes
│   ├── server.ts                # Express app entry point
│   ├── package.json
│   └── vercel.json
└── README.md
```

---

## Frontend Routes

| Route | Page | Description |
| --- | --- | --- |
| `/` | `HomePage` | Landing page with hero, features, pricing, and CTA sections |
| `/generate` | `Generate` | Create a new AI thumbnail |
| `/generate/:id` | `Generate` | View a specific generated thumbnail |
| `/my-generations` | `MyGenerations` | Browse and delete saved thumbnails (requires login) |
| `/preview` | `YtPreview` | Preview thumbnail inside a YouTube-style layout |
| `/about` | `About` | Mission pillars, how-it-works steps, and feature highlights |
| `/contact` | `Contact` | Support info, contact form with validation, and FAQ |
| `/login` | `Login` | Sign in or create an account |

---

## Backend API Endpoints

### Auth (`/api/auth`)
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | No | Create a new user account |
| `POST` | `/api/auth/login` | No | Sign in and establish session cookie |
| `GET` / `POST` | `/api/auth/verify` | Yes | Verify active session and return user |
| `POST` | `/api/auth/logout` | Yes | Destroy session and clear cookie |

### Thumbnails (`/api/thumbnail`)
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/thumbnail/generate` | Yes | Generate a thumbnail via Gemini & upload to Cloudinary |
| `DELETE` | `/api/thumbnail/delete/:id` | Yes | Delete a thumbnail belonging to the logged-in user |

### User (`/api/user`)
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/user/thumbnails` | Yes | List all thumbnails generated by the current user |
| `GET` | `/api/user/thumbnail/:id` | Yes | Fetch a single thumbnail by ID |

---

## Getting Started Locally

### Prerequisites
- **Node.js** 18+ (tested on v22)
- **MongoDB** database (e.g., MongoDB Atlas)
- **Google Gemini API key** with billing/credits enabled for image generation
- **Cloudinary** account for storing generated images

### 1. Clone the repository

```bash
git clone https://github.com/rushikesh-999/ThumbCraft.git
cd ThumbCraft
```

### 2. Configure & start the server

Create `server/.env`:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_random_session_secret
GEMINI_API_KEY=your_gemini_api_key
CLOUDINARY_URL=cloudinary://api_key:api_secret@cloud_name
```

Install dependencies and start:

```bash
cd server
npm install
npm run start
```

The server listens on `http://localhost:3000` (`GET /` returns `Server is Live!`).

### 3. Configure & start the client

In a new terminal:

```bash
cd client
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

---

## Troubleshooting

- **`POST /api/thumbnail/generate` returns `500`:**
  - Check the server console logs for the underlying error.
  - A common cause is **`402 RESOURCE_EXHAUSTED`** from Gemini (*prepayment credits depleted*). Top up billing or switch `GEMINI_API_KEY` at [Google AI Studio Billing](https://aistudio.google.com/billing).
  - Also verify `CLOUDINARY_URL` is valid if the error happens during upload.
- **MongoDB SRV lookup error (`querySrv ECONNREFUSED`):**
  - Ensure your machine has active internet access and DNS resolution for your MongoDB Atlas cluster, and that your IP address is allowed in Atlas Network Access.
- **Session / CORS issues:**
  - `server/server.ts` allows `http://localhost:5173` and `https://thumbcraft-pied.vercel.app` with `credentials: true`. If you run the client on a different origin, add it to the CORS `origin` list.

---

## Notes

- The **Contact** form currently performs client-side validation and displays confirmation feedback via `react-hot-toast`; it is not yet connected to a backend email/database endpoint.
- Both `client/` and `server/` include `vercel.json` files for Vercel deployment.