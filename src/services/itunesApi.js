const ITUNES_TOP_100_URL =
  "https://itunes.apple.com/us/rss/topalbums/limit=100/json";

export function normalizeAlbumEntry(entry, index) {
  const rawImage =
    entry["im:image"]?.[2]?.label || entry["im:image"]?.[0]?.label || "";
  // Upgrade 170x170 thumbnail to crisp 600x600 high-DPI artwork
  const highResImage = rawImage.replace(
    /\/\d+x\d+bb\.(png|jpg)$/,
    "/600x600bb.$1"
  );

  return {
    id: entry.id?.attributes?.["im:id"] || `album-${index}`,
    rank: index + 1,
    name: entry["im:name"]?.label?.replace(/\\/g, "") || "Unknown Album",
    artist: entry["im:artist"]?.label || "Unknown Artist",
    artistUrl: entry["im:artist"]?.attributes?.href || "#",
    artwork: highResImage,
    thumbnail: rawImage,
    price: entry["im:price"]?.label || "N/A",
    priceAmount: parseFloat(entry["im:price"]?.attributes?.amount || "0"),
    trackCount: parseInt(entry["im:itemCount"]?.label || "0", 10),
    genre: entry.category?.attributes?.label || "Music",
    releaseDate: entry["im:releaseDate"]?.attributes?.label || "Unknown",
    releaseTimestamp: new Date(entry["im:releaseDate"]?.label || 0).getTime(),
    rights: entry.rights?.label || "",
    appleMusicUrl: entry.link?.attributes?.href || "#",
  };
}

export async function fetchTopAlbums() {
  const response = await fetch(ITUNES_TOP_100_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch iTunes feed: ${response.status}`);
  }
  const data = await response.json();
  const entries = data?.feed?.entry || [];
  return entries.map((entry, idx) => normalizeAlbumEntry(entry, idx));
}
