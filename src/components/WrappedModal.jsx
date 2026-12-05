"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Modal, Button, Typography, Tag, Space, message } from "antd";
import {
  LeftOutlined,
  RightOutlined,
  CopyOutlined,
  FireFilled,
  CrownFilled,
  CustomerServiceOutlined,
} from "@ant-design/icons";
import { useAlbums } from "../context/AlbumContext";

const { Title, Text } = Typography;

const SLIDE_GRADIENTS = [
  "linear-gradient(135deg, #312e81 0%, #6d28d9 50%, #db2777 100%)",
  "linear-gradient(135deg, #065f46 0%, #0d9488 50%, #0284c7 100%)",
  "linear-gradient(135deg, #7c2d12 0%, #ea580c 50%, #eab308 100%)",
  "linear-gradient(135deg, #1e1b4b 0%, #4338ca 50%, #06b6d4 100%)",
  "linear-gradient(135deg, #831843 0%, #be185d 50%, #7e22ce 100%)",
];

export default function WrappedModal() {
  const {
    albums,
    favorites,
    recentlyViewedAlbums,
    isWrappedOpen,
    setIsWrappedOpen,
  } = useAlbums();

  const [step, setStep] = useState(0);

  // Reset to Slide 1 whenever modal opens
  useEffect(() => {
    if (isWrappedOpen) setStep(0);
  }, [isWrappedOpen]);

  // Keyboard navigation (Left / Right arrows)
  useEffect(() => {
    if (!isWrappedOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") setStep((s) => Math.min(s + 1, 4));
      if (e.key === "ArrowLeft") setStep((s) => Math.max(s - 1, 0));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isWrappedOpen]);

  const wrappedData = useMemo(() => {
    if (!albums || albums.length === 0) return null;

    const favAlbums = albums.filter((a) => favorites.includes(a.id));
    // Combine favorites + recently viewed to infer personal taste; fallback to full chart
    const personalPool =
      favAlbums.length > 0
        ? favAlbums
        : recentlyViewedAlbums.length > 0
        ? recentlyViewedAlbums
        : albums;

    const isPersonalized =
      favAlbums.length > 0 || recentlyViewedAlbums.length > 0;

    // 1. Top Genre
    const genreCounts = personalPool.reduce((acc, a) => {
      acc[a.genre] = (acc[a.genre] || 0) + 1;
      return acc;
    }, {});
    const topGenreEntry = Object.entries(genreCounts).sort(
      (a, b) => b[1] - a[1]
    )[0];
    const topGenre = topGenreEntry ? topGenreEntry[0] : "Pop";

    // 2. #1 Album Pick (highest chart-ranked album from favorites, or #1 overall)
    const sortedByRank = [...personalPool].sort((a, b) => a.rank - b.rank);
    const topAlbum = sortedByRank[0] || albums[0];

    // 3. Listener Persona calculation
    const avgTracks =
      personalPool.reduce((sum, a) => sum + a.trackCount, 0) /
      personalPool.length;
    const avgRank =
      personalPool.reduce((sum, a) => sum + a.rank, 0) / personalPool.length;

    let persona = {
      title: "The Chart Explorer",
      subtitle:
        "Always hunting across the Top Charts for your next favorite record.",
    };

    if (favAlbums.length === 0 && recentlyViewedAlbums.length === 0) {
      persona = {
        title: "Fresh Ears",
        subtitle:
          "Save albums with the heart icon to unlock a personalized taste profile!",
      };
    } else if (avgTracks >= 18) {
      persona = {
        title: "The Deluxe Collector",
        subtitle: `Your picks average ${Math.round(
          avgTracks
        )} tracks—you never settle for the standard edition.`,
      };
    } else if (avgRank <= 15) {
      persona = {
        title: "The Hitmaker Purist",
        subtitle: `With an average chart rank of #${Math.round(
          avgRank
        )}, you go straight for the biggest hits.`,
      };
    } else if (recentlyViewedAlbums.length >= 4) {
      persona = {
        title: "The Deep Crate Digger",
        subtitle: `You explored ${recentlyViewedAlbums.length} albums in detail—true music discovery energy.`,
      };
    }

    return {
      isPersonalized,
      favCount: favAlbums.length,
      viewedCount: recentlyViewedAlbums.length,
      topGenre,
      topAlbum,
      persona,
    };
  }, [albums, favorites, recentlyViewedAlbums]);

  if (!wrappedData) return null;

  const slides = [
    // Slide 0: Intro
    <div key="intro" style={{ textAlign: "center", padding: "24px 12px" }}>
      <Tag
        color="rgba(0,0,0,0.35)"
        style={{ color: "#fff", border: "none", marginBottom: 16 }}
      >
        2026 EDITION
      </Tag>
      <CustomerServiceOutlined
        style={{
          fontSize: 54,
          color: "#fff",
          display: "block",
          margin: "0 auto 16px",
        }}
      />
      <Title
        level={2}
        style={{ color: "#fff", margin: "0 0 12px", fontWeight: 800 }}
      >
        Your XYZ Music Wrapped
      </Title>
      <Text style={{ color: "rgba(255,255,255,0.9)", fontSize: 16 }}>
        {wrappedData.isPersonalized
          ? `You saved ${wrappedData.favCount} favorites and explored ${wrappedData.viewedCount} albums. Let's look at your sound.`
          : `Ready to unwrap what's dominating the Top ${albums.length} charts right now?`}
      </Text>
    </div>,

    // Slide 1: Top Genre
    <div key="genre" style={{ textAlign: "center", padding: "24px 12px" }}>
      <Text
        style={{
          color: "rgba(255,255,255,0.8)",
          textTransform: "uppercase",
          letterSpacing: 1.5,
          fontSize: 12,
        }}
      >
        {wrappedData.isPersonalized
          ? "Your #1 Sound"
          : "Chart Dominating Genre"}
      </Text>
      <Title
        level={1}
        style={{
          color: "#fff",
          margin: "16px 0",
          fontSize: 38,
          fontWeight: 900,
        }}
      >
        {wrappedData.topGenre}
      </Title>
      <Text style={{ color: "rgba(255,255,255,0.9)", fontSize: 15 }}>
        {wrappedData.isPersonalized
          ? `Nothing else came close in your saved & recently viewed rotation.`
          : `More albums in the Top ${albums.length} belong to ${wrappedData.topGenre} than any other genre.`}
      </Text>
    </div>,

    // Slide 2: #1 Album Pick
    <div key="album" style={{ textAlign: "center", padding: "12px" }}>
      <Text
        style={{
          color: "rgba(255,255,255,0.8)",
          textTransform: "uppercase",
          letterSpacing: 1.5,
          fontSize: 12,
        }}
      >
        <CrownFilled style={{ color: "#fde047", marginRight: 6 }} />
        {wrappedData.isPersonalized ? "Your Top Ranked Pick" : "Chart #1 Album"}
      </Text>
      <img
        src={wrappedData.topAlbum.artwork}
        alt={wrappedData.topAlbum.name}
        style={{
          width: 165,
          height: 165,
          borderRadius: 16,
          objectFit: "cover",
          margin: "16px auto",
          display: "block",
          boxShadow: "0 16px 32px rgba(0,0,0,0.45)",
        }}
      />
      <Title level={3} style={{ color: "#fff", margin: "0 0 4px" }}>
        {wrappedData.topAlbum.name}
      </Title>
      <Text
        style={{
          color: "rgba(255,255,255,0.9)",
          fontSize: 15,
          display: "block",
        }}
      >
        {wrappedData.topAlbum.artist} &bull; Chart #{wrappedData.topAlbum.rank}
      </Text>
    </div>,

    // Slide 3: Listener Persona
    <div key="persona" style={{ textAlign: "center", padding: "24px 12px" }}>
      <FireFilled
        style={{ fontSize: 44, color: "#fde047", marginBottom: 12 }}
      />
      <Text
        style={{
          color: "rgba(255,255,255,0.8)",
          textTransform: "uppercase",
          letterSpacing: 1.5,
          fontSize: 12,
          display: "block",
        }}
      >
        Your Listener Persona
      </Text>
      <Title
        level={2}
        style={{ color: "#fff", margin: "12px 0", fontWeight: 800 }}
      >
        {wrappedData.persona.title}
      </Title>
      <Text style={{ color: "rgba(255,255,255,0.9)", fontSize: 15 }}>
        {wrappedData.persona.subtitle}
      </Text>
    </div>,

    // Slide 4: Final Shareable Summary Card
    <div key="summary" style={{ padding: "8px 4px" }}>
      <div
        style={{
          background: "rgba(11, 13, 19, 0.55)",
          backdropFilter: "blur(10px)",
          borderRadius: 16,
          padding: 18,
          border: "1px solid rgba(255,255,255,0.2)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 16,
          }}
        >
          <img
            src={wrappedData.topAlbum.artwork}
            alt={wrappedData.topAlbum.name}
            style={{
              width: 72,
              height: 72,
              borderRadius: 10,
              objectFit: "cover",
            }}
          />
          <div style={{ minWidth: 0 }}>
            <Tag color="gold" style={{ marginBottom: 4 }}>
              {wrappedData.persona.title}
            </Tag>
            <div
              style={{
                color: "#fff",
                fontWeight: 700,
                fontSize: 16,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {wrappedData.topAlbum.name}
            </div>
            <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 13 }}>
              {wrappedData.topAlbum.artist}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 8,
            textAlign: "center",
            marginBottom: 16,
          }}
        >
          <div
            style={{
              background: "rgba(255,255,255,0.08)",
              padding: 10,
              borderRadius: 10,
            }}
          >
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>
              TOP GENRE
            </div>
            <div style={{ fontWeight: 700, color: "#fff", fontSize: 13 }}>
              {wrappedData.topGenre}
            </div>
          </div>
          <div
            style={{
              background: "rgba(255,255,255,0.08)",
              padding: 10,
              borderRadius: 10,
            }}
          >
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>
              SAVED
            </div>
            <div style={{ fontWeight: 700, color: "#fff", fontSize: 13 }}>
              {wrappedData.favCount} Albums
            </div>
          </div>
          <div
            style={{
              background: "rgba(255,255,255,0.08)",
              padding: 10,
              borderRadius: 10,
            }}
          >
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>
              EXPLORED
            </div>
            <div style={{ fontWeight: 700, color: "#fff", fontSize: 13 }}>
              {wrappedData.viewedCount} Viewed
            </div>
          </div>
        </div>

        <Button
          block
          size="large"
          icon={<CopyOutlined />}
          style={{ fontWeight: 700 }}
          onClick={() => {
            const shareText = `🎵 My 2026 XYZ Music Wrapped:\n🏆 Top Pick: ${wrappedData.topAlbum.name} by ${wrappedData.topAlbum.artist}\n🎧 Top Genre: ${wrappedData.topGenre}\n✨ Persona: ${wrappedData.persona.title}`;
            navigator.clipboard?.writeText(shareText);
            message.success("Wrapped summary copied to clipboard!");
          }}
        >
          Copy Shareable Summary
        </Button>
      </div>
    </div>,
  ];

  return (
    <Modal
      open={isWrappedOpen}
      onCancel={() => setIsWrappedOpen(false)}
      footer={null}
      width={440}
      centered
      styles={{
        content: {
          background: SLIDE_GRADIENTS[step],
          borderRadius: 22,
          padding: "20px 22px 24px",
          transition: "background 0.4s ease",
        },
      }}
    >
      {/* Top Story Progress Bars */}
      <div
        style={{ display: "flex", gap: 6, marginBottom: 20, paddingRight: 24 }}
      >
        {slides.map((_, idx) => (
          <div
            key={idx}
            onClick={() => setStep(idx)}
            style={{
              flex: 1,
              height: 4,
              borderRadius: 999,
              cursor: "pointer",
              background: idx <= step ? "#ffffff" : "rgba(255, 255, 255, 0.3)",
              transition: "background 0.25s ease",
            }}
          />
        ))}
      </div>

      {/* Active Slide Content */}
      <div
        style={{
          minHeight: 280,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {slides[step]}
      </div>

      {/* Story Navigation Controls */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 20,
        }}
      >
        <Button
          shape="round"
          icon={<LeftOutlined />}
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(s - 1, 0))}
          style={{
            background: "rgba(0,0,0,0.25)",
            color: "#fff",
            border: "none",
          }}
        >
          Back
        </Button>

        <Text style={{ color: "rgba(255,255,255,0.8)", fontSize: 12 }}>
          {step + 1} / {slides.length}
        </Text>

        {step < slides.length - 1 ? (
          <Button
            shape="round"
            onClick={() => setStep((s) => Math.min(s + 1, slides.length - 1))}
            style={{
              background: "#fff",
              color: "#111827",
              fontWeight: 700,
              border: "none",
            }}
          >
            Next <RightOutlined />
          </Button>
        ) : (
          <Button
            shape="round"
            onClick={() => setIsWrappedOpen(false)}
            style={{
              background: "#fff",
              color: "#111827",
              fontWeight: 700,
              border: "none",
            }}
          >
            Done
          </Button>
        )}
      </div>
    </Modal>
  );
}
