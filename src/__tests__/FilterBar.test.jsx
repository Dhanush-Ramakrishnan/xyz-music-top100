import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import FilterBar from "../components/FilterBar";
import { AlbumProvider } from "../context/AlbumContext";

global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({ feed: { entry: [] } }),
  })
);

describe("FilterBar", () => {
  it("updates search input value when user types", async () => {
    render(
      <AlbumProvider>
        <FilterBar />
      </AlbumProvider>
    );

    const searchInput = screen.getByPlaceholderText(
      /search by album title or artist/i
    );
    fireEvent.change(searchInput, { target: { value: "Michael Jackson" } });

    expect(searchInput.value).toBe("Michael Jackson");
  });
});
