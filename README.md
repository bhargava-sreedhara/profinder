
# ProFinder - Local Business Directory and Service Booking Platform

A full-stack MERN web application that works as a local business directory. Visitors browse service categories, sub-services and providers, and book services online. Administrators manage all content through a secured dashboard.

**Live demo:** https://profinder-psi.vercel.app/
**Admin login:** https://profinder-psi.vercel.app/admin-login

> **The backend runs on a free Render instance, which sleeps when idle. The first request after a quiet period can take 50 seconds or more, so please allow it time to wake up.**

## Features

### Public site

- Home page with a three-slide carousel, service categories, an About section, a "Why Choose ProFinder" section, an offers carousel and a common footer
- Main menu: Home, Services, Book Service, Offers, Blog, Contact Us
- Services > Service detail > Sub-service detail, with service providers listed as cards (name, phone, email, address)
- **Book Service** form with Service, Sub-service and Provider dropdowns plus customer name, email, phone, subject and message. Selections are pre-filled when you arrive from a provider card
- Offers page with alternating left and right layout
- Blogs page with cards, a detail view and a booking form in the sidebar
- Contact Us page with a form, address and map

### Admin dashboard
- Secure admin login using JWT, with login state kept in Context API and session storage
- Add, edit and delete services, sub-services, service providers, offers and blogs
- Service bookings table with sorting, searching and delete
- Blog image upload and delete using Multer and Cloudinary

### Validation and error handling
- Frontend validation plus server-side Mongoose schema validation
- Express APIs catch validation errors and return the appropriate HTTP status codes and messages
- The React frontend reads the API response status and shows the messages with React Toastify
- For updates, `matchedCount` and `modifiedCount` from the update result decide whether the API reports success, record not found, or no change

## Tech Stack

**Frontend (`profinder-client`)**
- React with Vite
- React Router
- Material UI (user forms) and Tailwind CSS (admin forms)
- Heroicons, Axios, React Toastify
- Context API for authentication

**Backend (`server`)**
- Node.js, Express.js
- MongoDB with Mongoose
- JSON Web Tokens and bcrypt
- Multer and Cloudinary for image uploads
- CORS, dotenv, nodemon

**Deployment**
- Frontend on Vercel (root directory: `profinder-client`)
- Backend on Render (root directory: `server`)
- Database on MongoDB Atlas

## Screenshots

### Home

## Home
<img src="screenshots/profinder-home-1.png" alt="ProFinder home 1" width="600" />

## Home
<img src="screenshots/profinder-home-2.png" alt="ProFinder home 2" width="600" />

## Home
<img src="screenshots/profinder-home-3.png" alt="ProFinder home 3" width="600" />

### Offers
<img src="screenshots/profinder-offers-view.png" alt="ProFinder Offers View" width="600" />

### Services View
<img src="screenshots/profinder-services-view.png" alt="Book Service page" width="600" />

### Book Service
<img src="screenshots/profinder-book-service-view.png" alt="Book Service page" width="600" />

### Admin
<img src="screenshots/profinder-admin-login.png" alt="Admin login" width="600" />

## Admin Service Provider
<img src="screenshots/profinder-admin-view.png" alt="Admin Add Service Provider" width="500" />

## Project Structure

```
profinder/
  profinder-client/    React frontend
  server/              Express API and MongoDB models
  .gitignore
```

## Getting Started

### Prerequisites
- Node.js and npm
- A MongoDB database (local or MongoDB Atlas)
- A Cloudinary account (for blog image uploads)

### 1. Clone the repository

```bash
git clone https://github.com/bhargava-sreedhara/profinder.git
cd profinder
```

### 2. Set up the server

```bash
cd server
npm install
```

Create a `.env` file in the `server` folder. Use `.env.example` as a template:

```env
PORT=9004
MONGODB_URI=MONGO DB URI
```

Start the server:

```bash
node server.js
```

### 3. Set up the client

```bash
cd ../profinder-client
npm install
```

Create a `.env` file in the `profinder-client` folder:

```env
VITE_BASE_API_URL=http://localhost:9004
```

Start the client:

```bash
npm run dev
```

## Deployment Notes

- **Vercel:** set the Root Directory to `profinder-client` and add `VITE_BASE_API_URL` pointing to the Render URL. Redeploy after changing it, because Vite reads these values at build time.
- **Render:** set the Root Directory to `server`, use `npm install` as the build command and `node server.js` as the start command, and add the server environment variables.
- **MongoDB Atlas:** allow the Render service through the Network Access list.

## Notes
- The `.env` files are not committed. Never publish real credentials.
- Admin accounts are created in the database. Create one before logging in to the dashboard.

## Author

**Bhargavarama Sreedhara**

Full Stack Developer (MERN, Laravel, Angular, MySQL)

## GitHub:
https://github.com/bhargava-sreedhara
