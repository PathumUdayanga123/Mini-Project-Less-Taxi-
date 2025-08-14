LessTaxi Travel Deals – Sri Lanka
A modern travel deals website built with Next.js (frontend) and Express.js (backend).
It has a clean, mobile-friendly design and lets users browse and filter travel deals easily.

Features
Responsive Design – Works well on mobile, tablet, and desktop using TailwindCSS

Search & Filter – Find deals by title or description, filter by category or location

Pagination – Smooth page navigation for better browsing

Modern UI – Simple, professional look with hover effects

Fast Performance – Powered by Next.js for speed

TypeScript – Ensures type safety in the frontend

Tech Stack
Frontend

Next.js 14 – React framework with App Router

TypeScript – Type-safe coding

TailwindCSS – Utility-first CSS framework

React Hooks – State and logic handling

Backend

Express.js – Node.js web framework

JSON data – For demo purposes only

CORS – Cross-origin resource sharing enabled

Prerequisites
You’ll need:

Node.js v16+

npm (comes with Node.js)

Git

Quick Setup
Clone the repository

bash
Copy
Edit
git clone <your-repo-url>
cd lesstaxi-deals
Backend Setup

bash
Copy
Edit
cd backend
npm install
npm run dev
Backend runs at http://localhost:5000

Frontend Setup
Open a new terminal:

bash
Copy
Edit
cd frontend
npm install
npm run dev
Frontend runs at http://localhost:3000

Project Structure
lua
Copy
Edit
lesstaxi-deals/
├── backend/
│   ├── server.js
│   ├── data/deals.json
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/ (pages and layout)
│   │   ├── components/ (DealCard, SearchFilter, Pagination)
│   │   └── types/deals.ts
│   ├── package.json
│   ├── tailwind.config.js
│   └── next.config.js
└── README.md
API Endpoints
Get All Deals
GET /api/deals
Query params:

page – Page number (default: 1)

limit – Items per page (default: 6)

search – Search term

category – Filter by category

location – Filter by location

Get Single Deal
GET /api/deals/:id

Categories: City Tour, Cultural, Historical, Adventure, Wildlife, Beach
Locations: Colombo, Kandy, Galle, Ella, Yala, Negombo

Deployment
Frontend (Vercel)

bash
Copy
Edit
cd frontend
npm run build
Deploy to Vercel or another platform.

Backend (Heroku/Railway)

bash
Copy
Edit
cd backend
Deploy to your hosting platform.

Customization
Add new deals – Edit backend/data/deals.json

Change styles – Update TailwindCSS classes or tailwind.config.js

Modify API – Edit backend/server.js

Troubleshooting
Port already in use

bash
Copy
Edit
npx kill-port 3000
npx kill-port 5000
CORS errors

Make sure backend runs on port 5000

Check frontend API URLs

Module not found

bash
Copy
Edit
rm -rf node_modules package-lock.json
npm install
Development Workflow
Frontend changes

bash
Copy
Edit
cd frontend
npm run dev
Backend changes

bash
Copy
Edit
cd backend
npm run dev
Testing Checklist
Homepage loads without errors

Deals display and images load correctly

Search works for titles and descriptions

Filters work by category and location

Pagination works smoothly

Layout adjusts for mobile, tablet, and desktop

No console errors, loads fast

Future Improvements
User login and signup

Booking and payment system

Reviews and ratings

Real-time deal availability

Admin panel for deal management

Email notifications and social sharing

Advanced filters (price, ratings, etc.)

Support
If you face issues:

Check the troubleshooting section

Make sure dependencies are installed

Check Node.js version

Ensure both frontend and backend are running

Acknowledgments
TailwindCSS for styling

Next.js team for the framework

Unsplash for free images

Express.js for backend

This project was created for the LessTaxi internship interview.