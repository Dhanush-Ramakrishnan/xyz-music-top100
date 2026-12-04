import { normalizeAlbumEntry } from "../services/itunesApi";

describe("normalizeAlbumEntry", () => {
  it("normalizes nested iTunes RSS fields and upgrades image resolution to 600x600", () => {
    const mockEntry = {
      "im:name": { label: "o\\i" },
      "im:artist": { label: "Peter Gabriel" },
      "im:image": [
        {
          label:
            "https://is1-ssl.mzstatic.com/image/thumb/cover.jpg/55x55bb.png",
        },
        {
          label:
            "https://is1-ssl.mzstatic.com/image/thumb/cover.jpg/60x60bb.png",
        },
        {
          label:
            "https://is1-ssl.mzstatic.com/image/thumb/cover.jpg/170x170bb.png",
        },
      ],
      "im:price": { label: "$19.99", attributes: { amount: "19.99" } },
      "im:itemCount": { label: "26" },
      category: { attributes: { label: "Rock" } },
      id: { attributes: { "im:id": "6818148729" } },
    };

    const result = normalizeAlbumEntry(mockEntry, 5);

    expect(result.rank).toBe(6);
    expect(result.name).toBe("oi");
    expect(result.artist).toBe("Peter Gabriel");
    expect(result.artwork).toBe(
      "https://is1-ssl.mzstatic.com/image/thumb/cover.jpg/600x600bb.png"
    );
    expect(result.priceAmount).toBe(19.99);
    expect(result.trackCount).toBe(26);
  });
});
