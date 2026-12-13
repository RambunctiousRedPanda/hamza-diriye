---
title: ZipTrip
summary: An AI trip planner that generates a personalized packing checklist from your destination, trip purpose and live weather.
date: May 2025
type: web app
tech: [React, Vite, Node.js, Express, Firebase, Gemini API]
team: true
role: Built the React frontend for creating trips and checking off packing items, and set up Firebase Authentication and the Firestore database that saves trips and checklist progress.
github: https://github.com/AyomideAw/ZipTrip
highlights:
  - title: AI packing lists
    text: Gemini builds a checklist from the destination, trip purpose and live weather.
  - title: Saved progress
    text: Trips and checked-off items persist in Firestore across sessions.
  - title: Secure sign-in
    text: Google and email login through Firebase Authentication.
  - title: Activity ideas
    text: Suggests things to do at the destination using Google Places data.
order: 1
# demo: https://...   ← add a live demo link here
---

## What it does

ZipTrip takes the guesswork out of packing. Users create a trip with a destination, duration and purpose, and ZipTrip builds a packing checklist tailored to that trip.

- **Sign in** with Google or email through Firebase Authentication
- **Create and save trips** with destination, duration and purpose
- **AI-generated packing lists** from Google's Gemini API, informed by live weather data
- **Interactive checklist**: check items off as you pack
- **Saved progress**: trips and checklist state are stored in Firestore, so they persist across sessions
- **Activity tab** that suggests things to do at the destination

## How it's built

| Layer | Technology |
|---|---|
| Frontend | React + Vite |
| Backend | Node.js + Express (handles Gemini API communication) |
| Authentication | Firebase Authentication (Google & email) |
| Database | Firestore |
| AI | Gemini API for purpose-aware packing lists |
| Data | Google Places API (destination info), OpenWeather API (weather), both orchestrated through Gemini |
