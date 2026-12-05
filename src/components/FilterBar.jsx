"use client";

import React from "react";
import { Row, Col, Input, Select, Switch, Space, Typography } from "antd";
import { SearchOutlined, HeartFilled } from "@ant-design/icons";
import { useAlbums } from "../context/AlbumContext";

const { Text } = Typography;

export default function FilterBar() {
  const {
    albums,
    searchQuery,
    setSearchQuery,
    genres,
    selectedGenre,
    setSelectedGenre,
    sortBy,
    setSortBy,
    showFavoritesOnly,
    setShowFavoritesOnly,
  } = useAlbums();

  return (
    <section
      aria-label="Album filters"
      style={{ maxWidth: 1360, margin: "24px auto 0", padding: "0 24px" }}
    >
      <Row gutter={[12, 12]} align="middle">
        <Col xs={24} md={9} lg={9}>
          <Input
            size="large"
            allowClear
            prefix={<SearchOutlined style={{ color: "#94a3b8" }} />}
            placeholder="Search by album title or artist..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search albums or artists"
          />
        </Col>

        <Col xs={12} sm={8} md={6} lg={6}>
          <Select
            mode="multiple"
            size="large"
            allowClear
            maxTagCount="responsive"
            placeholder="All Genres"
            style={{ width: "100%" }}
            value={selectedGenre}
            onChange={setSelectedGenre}
            aria-label="Filter by genres"
            options={genres.map((genre) => ({
              value: genre,
              label: genre,
            }))}
          />
        </Col>

        <Col xs={12} sm={8} md={5} lg={5}>
          <Select
            size="large"
            style={{ width: "100%" }}
            value={sortBy}
            onChange={setSortBy}
            aria-label="Sort albums"
            options={[
              {
                value: "rank",
                label: `Chart Rank (#1 - #${albums.length || 100})`,
              },
              { value: "newest", label: "Release Date (Newest)" },
              { value: "price-asc", label: "Price (Low to High)" },
              { value: "price-desc", label: "Price (High to Low)" },
              { value: "tracks", label: "Track Count (Most)" },
            ]}
          />
        </Col>

        <Col
          xs={24}
          sm={8}
          md={4}
          lg={4}
          style={{ display: "flex", justifyContent: "flex-end" }}
        >
          <Space>
            <Switch
              checked={showFavoritesOnly}
              onChange={setShowFavoritesOnly}
              aria-label="Favorites Only"
            />
            <Text>
              <HeartFilled
                style={{
                  color: showFavoritesOnly ? "#f43f5e" : "#94a3b8",
                  marginRight: 4,
                }}
              />
              Favorites
            </Text>
          </Space>
        </Col>
      </Row>
    </section>
  );
}
