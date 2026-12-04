"use client";

import React from "react";
import { Row, Col, Spin, Alert, Empty } from "antd";
import { useAlbums } from "../context/AlbumContext";
import AlbumCard from "./AlbumCard";

export default function AlbumGrid() {
  const { filteredAlbums, loading, error } = useAlbums();

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "80px 24px" }}>
        <Spin size="large" tip="Loading Top 100 Albums from iTunes...">
          <div style={{ padding: 40 }} />
        </Spin>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ maxWidth: 720, margin: "48px auto", padding: "0 24px" }}>
        <Alert
          type="error"
          showIcon
          message="Failed to Load Albums"
          description={error}
        />
      </div>
    );
  }

  if (filteredAlbums.length === 0) {
    return (
      <div style={{ padding: "64px 24px" }}>
        <Empty description="No albums match your current search or filter criteria." />
      </div>
    );
  }

  return (
    <main
      style={{ maxWidth: 1360, margin: "24px auto 96px", padding: "0 24px" }}
    >
      <Row gutter={[18, 18]}>
        {filteredAlbums.map((album) => (
          <Col key={album.id} xs={24} sm={12} md={8} lg={6} xl={6}>
            <AlbumCard album={album} />
          </Col>
        ))}
      </Row>
    </main>
  );
}
