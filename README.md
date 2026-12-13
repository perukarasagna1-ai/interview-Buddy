# AI Interview Buddy

**Practice Today, Succeed Tomorrow.**

AI Interview Buddy is a modern, responsive mock interview platform built with React, CSS, Firebase (Authentication & Cloud Firestore), and live AI answer evaluation.

## Features

- **Firebase Authentication**: Sign up (creates user profile in Firestore), login, logout, and persistent sessions.
- **User Profile Management (`/profile`)**: View UID, email, member creation date, total completed interviews, and update your full name.
- **Candidate Dashboard (`/dashboard`)**: Live statistics from Firestore (Total Interviews Completed, Average Score, Best Score, Questions Answered, Recent Activity, Skills Improvement, and Recommended Questions).
- **7 Interview Categories (`/categories`)**: HR, Technical, Frontend Developer, Backend Developer, Python, Java, and General Interview (5–10 questions per session).
- **Mock Interview Runner (`/interview/:categoryId`)**: One question at a time, progress bar, answering hints, validation, and automatic Firestore saving.
- **AI Feedback & Results (`/results/:interviewId`)**: Evaluates answers using Gemini or OpenAI APIs (shows a clear configuration prompt if no API key is set—never generates fake scores).
- **Interview History (`/history`)**: Reads saved sessions from Firestore `interviews` collection with category filter, View Feedback, Retry, and Delete.

## Firestore Data Structure & Security Rules

- `users/{userUID}`: `uid`, `name`, `email`, `createdAt`, `totalInterviews`
- `interviews/{interviewID}`: `userId`, `category`, `questions`, `answers`, `totalQuestions`, `completedQuestions`, `totalScore`, `feedback`, `completedAt`, `status`
- Security rules are defined in [firestore.rules](firestore.rules) and restrict every read/write to `request.auth.uid`.

## Environment Setup

1. Copy `.env.example` to `.env` and fill in your Firebase Web App config (`VITE_FIREBASE_*`) from your `"Interview"` Firebase project.
2. Add `VITE_GEMINI_API_KEY` or `VITE_OPENAI_API_KEY` for live AI evaluation (or enter them in the in-app **Setup** modal).
3. Deploy Firestore rules:
   ```bash
   firebase deploy --only firestore:rules
   ```
4. Run locally:
   ```bash
   npm install
   npm run dev
   ```
