# Artisan Store — Imperial Collective 🏺

A high-fidelity digital showroom for independent artisans. This platform combines ancient craftsmanship techniques with modern architectural dark-mode design to create a premier shopping experience.

---

## 🔥 Key Features

- **Elite Dark Aesthetics**: Premium Glassmorphism UI inspired by high-end design houses.
- **Monochromatic Purge**: A strictly professional, zero-color-bleed visual architecture.
- **Admin Command Centre**: Complete control over artifact inventory, dispatch logs, and analytics.
- **Home Exhibition**: Dynamic control over which masterpieces are featured in the landing gallery.
- **Secured Onboarding**: Distinct portals for Customer Access and Administrative Authenticated Terminals.
- **Micro-Animations**: Ultra-smooth transitions powered by Framer Motion.

---

## 🛠 Tech Stack

- **Frontend**: HTML5, CSS3 (Tailwind CSS), JavaScript (ES6+), and React (Vite).
- **Backend**: Node.js, Express, MongoDB, and Mongoose ODM.
- **Security**: JWT (JSON Web Tokens) for authentication and Bcrypt for password encryption.



---

## 🚀 Execution Guide

### 1. Prerequisite Environment
Create a `.env` file in the `backend/` directory with the following variables:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_ultra_secure_secret_key
ADMIN_EMAIL=admin@artisan.com
ADMIN_PASSWORD=admin123
```

### 2. Ignition Flow

#### Backend Installation & Launch:
```bash
cd backend
npm install
npm run dev
```

#### Database Injection (Optional):
To seed the database with certified high-fidelity artifacts but *once you run this,the database which will be their will get cleared*:
```bash
cd backend
npm run seed
```

#### Frontend Installation & Launch:
```bash
cd frontend
npm install
npm run dev
```

---

## 📐 Portfolio Access

- **Main Store**: [http://localhost:5173/](http://localhost:5173/)
- **Administrative Portal**: [http://localhost:5173/admin-login](http://localhost:5173/admin-login)

---

> *Built for a Lifetime. Professionally Authored.* ⚒️🏛️
