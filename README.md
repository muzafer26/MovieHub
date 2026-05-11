# MovieHub

A beautifully designed, fully client-side movie & TV discovery web application built with vanilla HTML, CSS, and JavaScript. MovieHub serves as a modern JustWatch clone that provides content discovery, advanced search, and streaming platform availability.

## Features

- **Trending & Discovery**: Browse the most popular and trending movies/TV shows globally.
- **Rich Media**: High-quality backdrops and posters provided by The Movie Database (TMDB).
- **Streaming Availability (OTT)**: Directly find out where a movie or TV show is available to stream (Netflix, Prime Video, Disney+, Hotstar, Apple TV+, etc.) in your region using the TMDB Watch Providers API.
- **In-App Trailers**: Watch high-quality YouTube trailers in an immersive fullscreen modal directly within the app, without being redirected.
- **Watchlist**: Save movies and TV shows to your personal watchlist. Uses `localStorage` to persist data, requiring no user account or database.
- **Global Search**: Press `/` anywhere to focus the search bar and get live debounced suggestions.
- **Dark & Light Mode**: A sleek UI that supports both dark and light themes.

## Tech Stack

- **Frontend**: Vanilla HTML5, CSS3 (Custom Properties & BEM methodology), ES6+ JavaScript.
- **No Frameworks**: Completely built without React, Vue, or Angular, ensuring a zero-build-step deployment.
- **APIs**:
  - [TMDB API](https://developer.themoviedb.org/docs) (Primary data source + Watch Providers)

## Getting Started

Because MovieHub is purely a client-side application, getting it running locally is incredibly simple.

### Prerequisites
You will need a lightweight local server to run the application because of ES Modules (`<script type="module">`).

### Running Locally

1. Clone the repository:
   \`\`\`bash
   git clone https://github.com/muzafer26/MovieHub.git
   cd MovieHub
   \`\`\`

2. Start a local server:
   If you have Node.js installed:
   \`\`\`bash
   npx serve .
   \`\`\`
   Or using Python:
   \`\`\`bash
   python -m http.server 8080
   \`\`\`

3. Open your browser and navigate to `http://localhost:8080` (or the port provided by your server).

## File Structure

\`\`\`
MovieHub/
├── index.html                  # SPA shell
├── css/
│   ├── base.css                # Reset, variables, typography
│   ├── layout.css              # Grid, layout wrappers
│   ├── components.css          # Badges, buttons, cards
│   └── pages.css               # Page-specific styling
├── js/
│   ├── main.js                 # App entry point
│   ├── router.js               # Hash-based SPA routing
│   ├── api/
│   │   ├── tmdb.js             # TMDB API fetching and caching
│   ├── store/
│   │   ├── preferences.js      # Theme and region logic
│   │   ├── watchlist.js        # LocalStorage Watchlist CRUD
│   ├── components/             # Reusable UI components
│   └── pages/                  # Page renderers
└── README.md
\`\`\`

## Deployment

MovieHub is designed to be hosted directly on **GitHub Pages** without any build steps. Simply configure your repository to deploy from the `main` branch root.

## Note on API Keys
This project currently uses a client-side TMDB API key for portfolio demonstration purposes.

---
*Inspired by JustWatch — Rebuilt from scratch with vanilla JavaScript.*
