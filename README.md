# RESUMECVAI

An AI-powered resume and cover letter builder, built with the MERN stack.

🏆 1st place, GOMYCODE Nigeria Online Demo Day

**Live demo:** (https://resume-builder-fawn-eight.vercel.app/)

![RESUMECVAI screenshot]<img width="1521" height="686" alt="image" src="https://github.com/user-attachments/assets/9cae6bcf-ab35-4d18-8f9c-b6450d3c8662" />


## Why I built it

Before my bootcamp, I paid about $5 to get a CV made. RESUMECVAI lets people build one themselves, with AI help on the writing.

## Features

- Create an account and sign in
- Build a resume with a live preview and profile photo
- Improve resume content with AI
- Generate cover letters with AI
- Save your resume as a PDF through the browser’s print dialog

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React 19, Vite, Redux Toolkit, React Context, React Router, Tailwind CSS, Axios |
| Backend | Node.js, Express, MongoDB, Mongoose, JWT, Multer |
| Services | Gemini API (AI), ImageKit (images), Brevo (email) |
| Hosting | Vercel (frontend), Render (backend) |

## Run it locally

You need Node.js, a MongoDB database, and API keys for Gemini, ImageKit and Brevo.

```bash
git clone [your repo URL]
cd resume-builder

# Backend
cd server
npm install
npm run dev

# Frontend, in a second terminal
cd client
npm install
npm run dev
```

## Environment variables

Create a `.env` file in the backend folder. Never commit it.

```env
MONGODB_URI=
JWT_SECRET=
GEMINI_API_KEY=
IMAGEKIT_PRIVATE_KEY=
BREVO_API_KEY=
# Set to true to require email verification
AUTH_REQUIRE_VERIFICATION=false
```

## Note

The backend runs on Render’s free tier, so the first request after a quiet period may be slow.

## Roadmap

- Resume analytics and AI scoring
- Job opportunity suggestions

## Author

**James Abiola Bisiriyu**, full-stack developer in Lagos, Nigeria.
