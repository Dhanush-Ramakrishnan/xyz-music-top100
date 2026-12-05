const ITUNES_TOP_100_URL =
  "https://itunes.apple.com/us/rss/topalbums/limit=100/json";

const PRESERVED_ACRONYMS = new Set([
  "EP",
  "LP",
  "TV",
  "II",
  "III",
  "IV",
  "USA",
  "UK",
  "OST",
]);

function cleanAndFormatName(rawLabel) {
  if (!rawLabel) return "Unknown Album";

  // 1. Remove stray escape backslashes and normalize whitespace
  let cleaned = rawLabel.replace(/\\/g, "").trim().replace(/\s+/g, " ");

  // 2. Strip outer square brackets when the entire title/track is wrapped in [...]
  // e.g., "[Genesys]" -> "Genesys", while keeping "[2022 Mix]" inside a longer title
  cleaned = cleaned.replace(/^\[([^\[\]]+)\]$/, "$1").trim();

  // 3. Collapse stylized single-character spacing (e.g., "p a r a d 0 x 1 c" -> "parad0x1c")
  cleaned = cleaned.replace(/\b(?:[a-zA-Z0-9]\s){2,}[a-zA-Z0-9]\b/g, (match) =>
    match.replace(/\s+/g, "")
  );

  // 4. Apply uniform Title Case across all words
  return cleaned
    .split(" ")
    .map((word) => {
      const upper = word.toUpperCase();
      if (PRESERVED_ACRONYMS.has(upper.replace(/[^A-Z0-9]/g, ""))) {
        return upper;
      }
      return word
        .toLowerCase()
        .replace(
          /(^|[\(\[\"\'])([a-z0-9])/,
          (_, prefix, char) => prefix + char.toUpperCase()
        );
    })
    .join(" ");
}

export function normalizeAlbumEntry(entry, index) {
  const rawImage =
    entry["im:image"]?.[2]?.label || entry["im:image"]?.[0]?.label || "";
  const highResImage = rawImage.replace(
    /\/\d+x\d+bb\.(png|jpg)$/,
    "/600x600bb.$1"
  );

  const formattedName = cleanAndFormatName(entry["im:name"]?.label);
  const artist = entry["im:artist"]?.label?.trim() || "Unknown Artist";

  return {
    id: entry.id?.attributes?.["im:id"] || `album-${index}`,
    rank: index + 1,
    name: formattedName,
    normalizedKey: formattedName.toLowerCase(),
    artist,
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

export async function fetchAlbumTracks(albumId) {
  const response = await fetch(
    `https://itunes.apple.com/lookup?id=${encodeURIComponent(
      albumId
    )}&entity=song`
  );
  if (!response.ok) {
    throw new Error(`Failed to fetch tracklist: ${response.status}`);
  }
  const data = await response.json();
  const results = data?.results || [];

  const rawTracks = results
    .filter((item) => item.wrapperType === "track")
    .map((track) => {
      const totalSeconds = Math.floor((track.trackTimeMillis || 0) / 1000);
      const minutes = Math.floor(totalSeconds / 60);
      const seconds = String(totalSeconds % 60).padStart(2, "0");
      const formattedTrackName = cleanAndFormatName(track.trackName);

      return {
        trackId: track.trackId,
        trackNumber: track.trackNumber,
        trackName: formattedTrackName,
        artistName: track.artistName,
        previewUrl: track.previewUrl || null,
        duration: totalSeconds > 0 ? `${minutes}:${seconds}` : "--:--",
      };
    });

  // Ensure every track name in the album is unique
  const nameCounts = rawTracks.reduce((acc, t) => {
    const key = t.trackName.toLowerCase();
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const seenTrackNames = new Set();
  return rawTracks.map((track) => {
    const key = track.trackName.toLowerCase();
    let uniqueTrackName = track.trackName;

    if (nameCounts[key] > 1 || seenTrackNames.has(key)) {
      uniqueTrackName = `${track.trackName} (Track #${track.trackNumber})`;
    }
    seenTrackNames.add(uniqueTrackName.toLowerCase());

    return {
      ...track,
      trackName: uniqueTrackName,
    };
  });
}
export async function fetchTopAlbums() {
  const response = await fetch(ITUNES_TOP_100_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch iTunes feed: ${response.status}`);
  }
  const data = await response.json();
  const entries = data?.feed?.entry || [];

  const normalized = entries.map((entry, idx) =>
    normalizeAlbumEntry(entry, idx)
  );

  // Count occurrences of each case-insensitive album name
  const nameCounts = normalized.reduce((acc, album) => {
    acc[album.normalizedKey] = (acc[album.normalizedKey] || 0) + 1;
    return acc;
  }, {});

  // Ensure every displayed album title is 100% unique (e.g., "Christmas (Michael Bublé)")
  const seenNames = new Set();
  return normalized.map((album) => {
    let uniqueName = album.name;

    if (nameCounts[album.normalizedKey] > 1) {
      uniqueName = `${album.name} (${album.artist})`;
    }

    // Fallback safeguard if even "Album (Artist)" collides
    if (seenNames.has(uniqueName.toLowerCase())) {
      uniqueName = `${uniqueName} #${album.rank}`;
    }
    seenNames.add(uniqueName.toLowerCase());

    return {
      ...album,
      name: uniqueName,
    };
  });
}
