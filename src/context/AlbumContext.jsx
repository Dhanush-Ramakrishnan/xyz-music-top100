"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
} from "react";
import { message } from "antd";
import { fetchTopAlbums } from "../services/itunesApi";

const AlbumContext = createContext(null);

export function AlbumProvider({ children }) {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter & Sort States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState([]);
  const [sortBy, setSortBy] = useState("rank");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Interactive User Features
  const [favorites, setFavorites] = useState([]);
  const [compareIds, setCompareIds] = useState([]);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState([]);
  const [activeAlbum, setActiveAlbum] = useState(null);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  const [isInsightsOpen, setIsInsightsOpen] = useState(false);
  const [isWrappedOpen, setIsWrappedOpen] = useState(false);
  useEffect(() => {
    try {
      const savedFavs = JSON.parse(
        localStorage.getItem("xyz_favorites") || "[]"
      );
      const savedRecent = JSON.parse(
        localStorage.getItem("xyz_recent") || "[]"
      );
      setFavorites(savedFavs);
      setRecentlyViewedIds(savedRecent);
    } catch {
      // Ignore storage errors in restricted modes
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    fetchTopAlbums()
      .then((data) => {
        if (isMounted) {
          setAlbums(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (isMounted) setError(err.message);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const toggleFavorite = (albumId) => {
    const exists = favorites.includes(albumId);
    const updated = exists
      ? favorites.filter((id) => id !== albumId)
      : [...favorites, albumId];

    setFavorites(updated);
    localStorage.setItem("xyz_favorites", JSON.stringify(updated));
    message.success(exists ? "Removed from favorites" : "Added to favorites");
  };

  const toggleCompare = (albumId) => {
    if (compareIds.includes(albumId)) {
      setCompareIds(compareIds.filter((id) => id !== albumId));
      return;
    }
    if (compareIds.length >= 3) {
      message.warning("You can compare up to 3 albums at once.");
      return;
    }
    setCompareIds([...compareIds, albumId]);
  };

  const clearCompare = () => {
    setCompareIds([]);
    setIsCompareModalOpen(false);
  };
  const clearRecentlyViewed = () => {
    setRecentlyViewedIds([]);
    localStorage.removeItem("xyz_recent");
  };
  const openAlbumDetails = (album) => {
    setActiveAlbum(album);
    setRecentlyViewedIds((prev) => {
      const updated = [album.id, ...prev.filter((id) => id !== album.id)].slice(
        0,
        8
      );
      localStorage.setItem("xyz_recent", JSON.stringify(updated));
      return updated;
    });
  };

  const genres = useMemo(() => {
    const unique = new Set(albums.map((a) => a.genre));
    return Array.from(unique).sort();
  }, [albums]);

  const filteredAlbums = useMemo(() => {
    return albums
      .filter((album) => {
        if (showFavoritesOnly && !favorites.includes(album.id)) return false;
        if (selectedGenre.length > 0 && !selectedGenre.includes(album.genre)) {
          return false;
        }
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            album.name.toLowerCase().includes(q) ||
            album.artist.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "price-asc":
            return a.priceAmount - b.priceAmount;
          case "price-desc":
            return b.priceAmount - a.priceAmount;
          case "newest":
            return b.releaseTimestamp - a.releaseTimestamp;
          case "tracks":
            return b.trackCount - a.trackCount;
          case "rank":
          default:
            return a.rank - b.rank;
        }
      });
  }, [
    albums,
    searchQuery,
    selectedGenre,
    sortBy,
    showFavoritesOnly,
    favorites,
  ]);

  const compareAlbums = useMemo(
    () => albums.filter((a) => compareIds.includes(a.id)),
    [albums, compareIds]
  );

  const recentlyViewedAlbums = useMemo(
    () =>
      recentlyViewedIds
        .map((id) => albums.find((a) => a.id === id))
        .filter(Boolean),
    [albums, recentlyViewedIds]
  );

  return (
    <AlbumContext.Provider
      value={{
        albums,
        filteredAlbums,
        genres,
        loading,
        error,
        searchQuery,
        setSearchQuery,
        selectedGenre,
        setSelectedGenre,
        sortBy,
        setSortBy,
        showFavoritesOnly,
        setShowFavoritesOnly,
        favorites,
        toggleFavorite,
        compareIds,
        compareAlbums,
        toggleCompare,
        clearCompare,
        isCompareModalOpen,
        setIsCompareModalOpen,
        activeAlbum,
        setActiveAlbum,
        openAlbumDetails,
        recentlyViewedAlbums,
        clearRecentlyViewed,
        isInsightsOpen,
        setIsInsightsOpen,
        isWrappedOpen,
        setIsWrappedOpen,
      }}
    >
      {children}
    </AlbumContext.Provider>
  );
}

export const useAlbums = () => {
  const ctx = useContext(AlbumContext);
  if (!ctx) throw new Error("useAlbums must be used within an AlbumProvider");
  return ctx;
};
