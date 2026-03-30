# ML-Powered Movie Recommendation Web App

Netflix-style movie discovery app built with React (Vite) + Tailwind CSS, featuring a client-side recommendation engine.

Implemented a client-side machine learning-based recommendation system using user behavior modeling and similarity scoring, deployed as a fully static web application.

## Features

- Search movies with TMDB API
- Trending and Popular sections
- Filters by genre, rating, and popularity
- Movie details page (poster, overview, release date, rating)
- Favorites page with persistent local storage
- Debounced search input
- Pagination via "Load More" in search results
- Loading skeleton UI states
- Smooth card hover effects and animated sections
- Fully responsive dark theme UI

## ML Recommendation Approach

Recommendations are generated fully on the client using:

- Favorite genres selected by the user
- Favorite movies and liked movies
- Interaction tracking (click/open/search signals)
- Weighted scoring:
  - Genre affinity match
  - Vote average (rating quality)
  - Popularity/vote_count signals
  - Interaction/engagement boosts
- Cosine similarity is included as an additional signal to create a stronger ML-like ranking feel.

Data is persisted in `localStorage`, so recommendations evolve as users interact with the app.

## Tech Stack

- React + Vite
- Tailwind CSS
- React Router (`HashRouter` for static hosting compatibility)
- Axios for API calls
- localStorage for personalization persistence
- gh-pages for deployment

## Project Structure

```txt
src/
  components/
  hooks/
  pages/
  services/
    api.js
  utils/
    recommendation.js
```

## Setup (Step-by-Step)

1. Install dependencies:

```bash
npm install
```

2. Create `.env` in project root:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

3. Start development server:

```bash
npm run dev
```

4. Build production bundle:

```bash
npm run build
```

5. Preview production build:

```bash
npm run preview
```

## GitHub Pages Deployment Guide

1. Update `homepage` in `package.json`:

```json
"homepage": "https://YOUR_GITHUB_USERNAME.github.io/movie-recommendation"
```

2. Make sure your repository name matches `movie-recommendation` or adjust accordingly.

3. Commit and push your code to GitHub.

4. Deploy:

```bash
npm run deploy
```

5. In GitHub repository settings, ensure Pages uses the `gh-pages` branch if needed.

## Notes

- This app is fully static and requires no backend.
- TMDB API key must be added via Vite env variables.
- `HashRouter` is used to avoid SPA refresh issues on GitHub Pages.
