# XYZ Music — Top 100 Albums

🚀 **Live Demo:** [https://xyz-music-top100.vercel.app/](https://xyz-music-top100.vercel.app/)

A responsive, modern web application built for XYZ's music launch that displays, filters, analyzes, and compares the live iTunes Top Albums RSS feed.

---

## Tech Stack

- **Framework:** Next.js 14 (App Router) & React 18 (ES6+ JavaScript)
- **UI Library & Styling:** Ant Design v5 (`antd`, `@ant-design/nextjs-registry`, `@ant-design/icons`)
- **State Management:** React Context API (`useMemo` derived selectors + `localStorage` persistence)
- **Deployment:** Vercel
- **Data Sources:**
  - [iTunes Top Albums RSS JSON Feed](https://itunes.apple.com/us/rss/topalbums/limit=100/json)
  - [iTunes Search / Lookup API](https://itunes.apple.com/lookup) (for full album tracklists & runtimes)
- **Testing:** Jest & React Testing Library (`jsdom`)

---

## Setup, Build & Run Instructions

### Prerequisites

- **Node.js:** `18.17` or higher
- **npm:** `9.x` or higher

### 1. Install Dependencies

```bash
git clone [https://github.com/](https://github.com/)<Dhanush-Ramakrishnan>/xyz-music-top100.git
cd xyz-music-top100
npm install

2. Run in Development Mode
npm run dev

Open http://localhost:3000 in your browser.

3. Build & Run for Production
npm run build
npm start


4. Run Automated Tests
npm test

Project Structure
xyz-music-top100/
├── src/
│   ├── app/
│   │   ├── globals.css             # Base CSS reset and dark-mode surface defaults
│   │   ├── layout.jsx              # Server Component root layout with AntdRegistry
│   │   └── page.jsx                # Main application entry view
│   ├── components/
│   │   ├── AlbumCard.jsx           # Responsive album card with rank badge, favorite & compare controls
│   │   ├── AlbumGrid.jsx           # Adaptive 24-column grid with contextual empty states & loaders
│   │   ├── AlbumModal.jsx          # Detailed album modal with live iTunes Lookup tracklist
│   │   ├── CompareDrawer.jsx       # Floating selection dock & side-by-side comparison matrix
│   │   ├── FilterBar.jsx           # Multi-field search, multi-select genre filter, sorting & favorites switch
│   │   ├── Header.jsx              # Responsive sticky navigation header with Insights & Wrapped triggers
│   │   ├── InsightsDrawer.jsx      # Real-time chart analytics drawer (pricing, genres, era split & highlights)
│   │   ├── Providers.jsx           # Client Component boundary for Ant Design ConfigProvider & AlbumProvider
│   │   ├── RecentlyViewed.jsx      # Horizontal shelf tracking recently inspected albums
│   │   └── WrappedModal.jsx        # Interactive 5-slide "2026 XYZ Music Wrapped" story recap modal
│   ├── context/
│   │   └── AlbumContext.jsx        # Centralized state store, memoized filter/sort pipeline & localStorage sync
│   ├── services/
│   │   └── itunesApi.js            # RSS feed adapter, string sanitization, deduplication & track lookup
│   └── __tests__/
│       ├── FilterBar.test.jsx      # Component tests for search and filtering interactions
│       └── itunesApi.test.js       # Unit tests for data normalization, title formatting & artwork upgrading
├── EXTRA_FEATURE.md                # Detailed overview of all value-add features
├── jest.config.js                  # Jest configuration for Next.js
├── jest.setup.js                   # JSDOM matchers and window.matchMedia polyfill
├── next.config.mjs                 # Next.js image domain configuration (*.mzstatic.com)
├── package.json
└── README.md


Architecture & Design Decisions

1.Server/Client Boundary for Ant Design SSR (AntdRegistry + Providers.jsx):

    src/app/layout.jsx stays a pure Server Component using @ant-design/nextjs-registry to extract Ant Design CSS-in-JS styles during SSR and prevent unstyled flashes.

    ConfigProvider (which accepts non-serializable functions like theme.darkAlgorithm) and AlbumProvider are isolated inside src/components/Providers.jsx ('use client').

2. Service-Layer Data Normalization & Deduplication (src/services/itunesApi.js):

    Schema Flattening: Maps Apple's XML-derived RSS structure (im:name.label, im:price.attributes.amount, im:itemCount.label) into clean objects with numeric types for accurate sorting.

    High-DPI Artwork Upgrading: Dynamically upgrades 170x170bb thumbnail URLs to 600x600bb for crisp retina rendering.

    Title & Track Sanitization: Strips escape backslashes (o\i), removes wrapping brackets ([Genesys]), collapses stylized character spacing (r e v e l a t 1 0 n s $\rightarrow$ Revelat10ns), standardizes Title Case, and disambiguates duplicate album/track names across the catalog.

    Dynamic Chart Count: Adapts UI labels (TOP {albums.length} and Chart Rank (#1 - #${albums.length})) dynamically to the exact entry count returned by Apple's live feed.

3. Predictable State Management & Mobile Responsiveness (AlbumContext.jsx, Header.jsx, CompareDrawer.jsx):

    Uses React Context API paired with useMemo to chain filtering (Favorites toggle, multi-select genres, and multi-field search across album title, artist, and genre) and sorting (Chart Rank, Release Date, Price Low/High, Track Count) with zero redundant re-renders.

    Side effects (localStorage writes and Ant Design message toasts) execute directly inside event handlers rather than inside state updater callbacks, maintaining strict purity under React 18 Strict Mode.

    Responsive layouts tested across mobile (360px+) and desktop viewports using Ant Design's breakpoint utilities and max-content floating docks.


Additional Features Implemented

Beyond displaying the Top Albums feed, this application includes six interactive features (see EXTRA_FEATURE.md for full details):

1. Side-by-Side Album Comparison Matrix (CompareDrawer.jsx): Select up to 3 albums to compare artwork, chart rank, price, track count, genre, release date, and automatically calculated Cost-Per-Track (priceAmount / trackCount).

2. Top 100 Chart Insights & Analytics Drawer (InsightsDrawer.jsx): Live aggregate metrics including average album price, average track count, top 6 genre distribution bars, 2026 vs. classic release split, and clickable chart highlights (Best Value, Lowest Priced, Highest Priced).

3. Interactive "2026 XYZ Music Wrapped" Story Modal (WrappedModal.jsx): A 5-slide Spotify Wrapped-style recap analyzing saved favorites and browsing history to reveal the user's #1 genre, top-ranked album pick, dynamic Listener Persona, and a one-click clipboard share card.

4. Live Album Tracklist Integration (AlbumModal.jsx): Queries Apple's iTunes Lookup API on modal open to display sanitized tracklists, individual track artists (for compilations), and full song runtimes (MM:SS)

5. Multi-Select Genre Filtering & Multi-Field Search (FilterBar.jsx): Filter across multiple genres simultaneously, search across album title, artist, and genre, and sort by 5 criteria.

6. Persistent Favorites & Recently Viewed Shelf (RecentlyViewed.jsx): localStorage-backed bookmarking with contextual empty states and a horizontal shelf of the last 8 inspected albums.


Assumptions & Trade-Offs

    ES6+ JavaScript vs. TypeScript: Implemented in clean, modular ES6+ JavaScript to prioritize rapid UI polish, multi-feature depth, and thorough edge-case handling within the 3-day window. Because all external data parsing is isolated in src/services/itunesApi.js and centralized in src/context/AlbumContext.jsx, migrating to TypeScript requires typing only those two boundaries.

    Client-Side Data Fetching: Fetching the iTunes RSS feed on the client guarantees live chart rankings on every session and keeps deployment lightweight on Vercel.

    Read-Only Tracklist vs. Partial Previews: Because the iTunes Lookup API returns full song runtimes alongside truncated 30-second audio clips, the album modal displays a clean, complete tracklist with full durations while directing full playback to Apple Music.

AI-Assisted Development Summary

1. AI Tools Used: Gemini

2. How It Was Used:

    Scaffolding the initial Next.js App Router + Ant Design SSR registry setup and Jest test configuration.

    Brainstorming UX enhancements (Chart Insights Drawer and Spotify Wrapped-style recap modal) and structuring documentation.

    Debugging Next.js Server/Client component serialization constraints (theme.darkAlgorithm), React Strict Mode double-toast behavior, and mobile viewport layout edge cases.

3. Manual Implementation & Engineering Ownership:

    Designed and refined the itunesApi.js normalization pipeline (regex sanitization for spaced/bracketed titles, duplicate album/track disambiguation, and 600x600 artwork upgrading).

    Engineered the multi-select genre filtering, multi-field search (album, artist, genre), and memoized sorting pipeline in AlbumContext.jsx.

    Built and tuned the responsive Ant Design dark-mode UI components, comparison matrix, analytics calculations, and personalized Wrapped persona logic.

```
