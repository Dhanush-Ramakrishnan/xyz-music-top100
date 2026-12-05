---

### 2. `EXTRA_FEATURE.md`

```markdown
# Additional Features — XYZ Music Top 100

To transform the Top 100 feed from a static catalog into an interactive music discovery experience, XYZ Music includes six interconnected features built around user exploration, value comparison, and personalization.

---

## 1. Side-by-Side Album Comparison Matrix (`CompareDrawer.jsx`)

- **How It Works:** Users can select up to **3 albums** from any grid card using the compare toggle button. Selecting at least one album activates a floating comparison dock at the bottom of the screen.
- **Comparison Metrics:** Clicking **Compare Now** opens a structured comparison table displaying:
  - High-resolution Album Artwork & Artist
  - Current Chart Rank (`#1` – `#N`)
  - Total Album Price & Track Count
  - **Calculated Cost-Per-Track (`priceAmount / trackCount`)**
  - Primary Genre & Release Date
- **User Value:** Helps shoppers evaluate standard releases against Deluxe Editions or Greatest Hits compilations (e.g., comparing track count and per-song value across multiple holiday or anthology releases) in a single view.

---

## 2. Top 100 Chart Insights & Analytics Drawer (`InsightsDrawer.jsx`)

- **How It Works:** Accessible from the **Insights** button in the top navigation bar, this slide-over drawer computes real-time aggregate statistics across the entire live chart using memoized selectors.
- **Insights Included:**
  - **Pricing & Track Averages:** Mean album price and average track count across the chart.
  - **Top Genres Breakdown:** Visual progress bars showing the top 6 genres by share and album count.
  - **Release Era Split:** Percentage comparison between current-year releases (`2026`) and catalog classics.
  - **Interactive Chart Highlights:** Automatically identifies the **Best Cost-Per-Track Album** (minimum 5 tracks), **Lowest Priced Album**, and **Highest Priced Album**. Clicking any highlight card opens that album's detail modal directly.

---

## 3. Interactive "2026 XYZ Music Wrapped" Story Modal (`WrappedModal.jsx`)

- **How It Works:** Inspired by Spotify Wrapped, clicking **2026 Wrapped** in the header launches a 5-slide interactive story modal with top progress indicators, button controls, and keyboard arrow navigation (`←` / `→`).
- **Dynamic Personalization:**
  - Analyzes the user's saved **Favorites** and **Recently Viewed** history (gracefully falling back to overall chart leaders for first-time visitors).
  - Highlights the user's **#1 Sound (Top Genre)**, **#1 Ranked Album Pick**, and assigns a dynamic **Listener Persona** (_The Deluxe Collector_, _The Hitmaker Purist_, _The Deep Crate Digger_, or _The Chart Explorer_).
  - Concludes with a shareable summary card and a one-click **Copy Shareable Summary** clipboard button.

---

## 4. Live Album Tracklist Integration via iTunes Lookup API (`AlbumModal.jsx`)

- **How It Works:** While Apple's RSS feed only provides album-level metadata, opening any album modal triggers an on-demand request to Apple's public iTunes Lookup endpoint (`https://itunes.apple.com/lookup?id={id}&entity=song`).
- **Enhancements:**
  - Renders the complete numbered tracklist with formatted song runtimes (`MM:SS`).
  - Applies string sanitization and deduplication so stylized track titles render cleanly.
  - For **"Various Artists"** compilations and soundtracks, displays each individual track's artist beneath the song title.

---

## 5. Multi-Select Genre Filtering & Multi-Field Search (`FilterBar.jsx` & `AlbumContext.jsx`)

- **Multi-Select Genres:** Users can filter by multiple genres simultaneously (e.g., `Rock` + `Alternative` + `Pop`) using Ant Design's responsive multi-select dropdown.
- **Unified Search:** Real-time search queries match across **album title**, **artist name**, and **genre** simultaneously.
- **5-Way Sorting:** Instant sorting by Chart Rank, Release Date (Newest), Price (Low to High), Price (High to Low), and Track Count (Most).

---

## 6. Persistent Favorites & Recently Viewed Shelf (`RecentlyViewed.jsx`)

- **Persistent Favorites:** Users can bookmark albums with the heart icon, view their saved count in the header badge, and toggle **Favorites** mode—backed by `localStorage` and a contextual empty state with a one-click **Browse All Albums** reset button.
- **Recently Viewed History:** Automatically records the last 8 inspected albums in `localStorage` and renders a quick-access horizontal shelf above the main grid with a **Clear** history option.
