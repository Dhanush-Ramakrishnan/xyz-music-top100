# XYZ Music — Top 100 Albums

A responsive, modern web application built for XYZ's music launch that displays, filters, analyzes, and compares the live iTunes Top Albums RSS feed.

---

## Tech Stack

- **Framework:** Next.js 14 (App Router) & React 18 (ES6+ JavaScript)
- **UI Library & Styling:** Ant Design v5 (`antd`, `@ant-design/nextjs-registry`, `@ant-design/icons`)
- **State Management:** React Context API (`useMemo` derived selectors + `localStorage` persistence)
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
git clone <your-repository-url>
cd xyz-music-top100
npm install
```
