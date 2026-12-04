# Additional Feature: Side-by-Side Album Comparison & Persistent Favorites

## Overview

To go beyond displaying a static Top 100 list, XYZ Music introduces two interconnected discovery features:

1. **Side-by-Side Album Comparison (Up to 3 Albums):**

   - Users can click the compare icon on up to 3 album cards.
   - A floating dock appears at the bottom of the screen displaying the selection count.
   - Clicking **Compare Now** opens a structured comparison matrix displaying artwork, artist, chart rank, album price, track count, genre, release date, and an automatically computed **Cost-Per-Track** metric (`priceAmount / trackCount`).

2. **Persistent Favorites & Recently Viewed History:**
   - Users can bookmark albums to their Favorites list and filter the catalog down to saved items using the **Favorites** switch.
   - Selections are persisted in `localStorage` so user preferences survive browser refreshes.

## User Value

When browsing charts containing both standard and deluxe releases (for example, comparing multiple holiday compilations or greatest hits albums), users can immediately compare track counts and per-track value in one table without opening multiple browser tabs.
