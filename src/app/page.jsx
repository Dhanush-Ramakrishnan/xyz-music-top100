"use client";

import React from "react";
import Header from "../components/Header";
import FilterBar from "../components/FilterBar";
import AlbumGrid from "../components/AlbumGrid";
import AlbumModal from "../components/AlbumModal";
import CompareDrawer from "../components/CompareDrawer";

export default function HomePage() {
  return (
    <>
      <Header />
      <FilterBar />
      <AlbumGrid />
      <AlbumModal />
      <CompareDrawer />
    </>
  );
}
