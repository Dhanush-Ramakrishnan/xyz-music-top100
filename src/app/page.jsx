"use client";

import React from "react";
import Header from "../components/Header";
import FilterBar from "../components/FilterBar";
import RecentlyViewed from "../components/RecentlyViewed";
import AlbumGrid from "../components/AlbumGrid";
import AlbumModal from "../components/AlbumModal";
import CompareDrawer from "../components/CompareDrawer";
import InsightsDrawer from "../components/InsightsDrawer";
import WrappedModal from "../components/WrappedModal";

export default function HomePage() {
  return (
    <>
      <Header />
      <FilterBar />
      <RecentlyViewed />
      <AlbumGrid />
      <AlbumModal />
      <CompareDrawer />
      <InsightsDrawer />
      <WrappedModal />
    </>
  );
}
