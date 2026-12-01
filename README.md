# 🍽️ Royal Foods – Restaurant Takeaway & Home Delivery

A modern restaurant website designed to make food discovery, takeaway and home delivery convenient. Royal Foods aims to provide customers with a smooth and user-friendly online food ordering experience.

## 🌟 Project Overview

**Royal Foods** is a restaurant takeaway and home delivery web application built to provide an accessible digital platform for customers to explore food offerings and connect with restaurant services.

The project uses modern web technologies, including React, TypeScript and Vite.

## 🚀 Technology Stack

- **Frontend:** React 19
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS 4
- **Icons:** Lucide React
- **Animations:** Motion
- **Backend:** Node.js and Express
- **AI Integration:** Google Gemini API
- **Maps Integration:** Google Maps Platform

## ✨ Project Goals

- Create a modern restaurant website.
- Provide a convenient takeaway and home delivery experience.
- Deliver a responsive user interface.
- Integrate modern web technologies.
- Support AI-powered functionality where required.
- Provide location-based functionality through Google Maps.

## 📁 Project Structure

```text
new-Royal-Foods/
│
├── public/              # Static assets
├── src/                 # Application source code
├── .env.example         # Environment variable template
├── .gitignore
├── bun.lock             # Dependency lockfile
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/Dipankarbishai13/new-Royal-Foods.git
```

### 2. Navigate to the project

```bash
cd new-Royal-Foods
```

### 3. Install dependencies

Using Bun:

```bash
bun install
```

Alternatively, using npm:

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory using `.env.example` as a reference.

```env
GEMINI_API_KEY=your_gemini_api_key
APP_URL=your_application_url
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

**Important:** Replace the placeholder values with your actual credentials. Never upload private API keys or secrets to GitHub.

### 5. Start the development server

Using Bun:

```bash
bun run dev
```

Or using npm:

```bash
npm run dev
```

Open the following URL in your browser:

```text
http://localhost:3000
```

## 🏗️ Build for Production

Create an optimized production build:

```bash
bun run build
```

Preview the production build:

```bash
bun run preview
```

## 🧪 Code Validation

Run TypeScript validation:

```bash
bun run lint
```

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Google Gemini API authentication |
| `APP_URL` | Application hosting URL |
| `VITE_GOOGLE_MAPS_API_KEY` | Google Maps browser API key |

Note: Variables prefixed with `VITE_` are exposed to the browser. Restrict browser API keys using appropriate Google Cloud API and website restrictions.

## 🛠️ Future Improvements

Potential enhancements for the platform include:

- Online food ordering and checkout.
- Food categories and menu management.
- Shopping cart functionality.
- Secure online payment integration.
- Order tracking.
- Customer registration and login.
- Restaurant administration dashboard.
- Customer reviews and ratings.
- Delivery location management.

## 👨‍💻 Developer

**Dipankar Bishai**

GitHub: [@Dipankarbishai13](https://github.com/Dipankarbishai13)

## 📌 Repository

[Royal Foods – GitHub Repository](https://github.com/Dipankarbishai13/new-Royal-Foods)

## 📄 License

No license has currently been specified. All rights and permissions remain subject to the repository owner's terms until a license is added.

---

⭐ If you find this project interesting, consider starring the repository!

**Royal Foods – Bringing Good Food Closer to You.** 🍕
