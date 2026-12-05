"use client";

import React from "react";
import { Button, Modal, Table, Space, Typography, Tag } from "antd";
import { SwapOutlined } from "@ant-design/icons";
import { useAlbums } from "../context/AlbumContext";

const { Text } = Typography;

export default function CompareDrawer() {
  const {
    compareAlbums,
    clearCompare,
    isCompareModalOpen,
    setIsCompareModalOpen,
  } = useAlbums();

  if (compareAlbums.length === 0) return null;

  const columns = [
    {
      title: "Metric",
      dataIndex: "metric",
      key: "metric",
      width: 140,
      render: (text) => (
        <Text type="secondary" strong>
          {text}
        </Text>
      ),
    },
    ...compareAlbums.map((album) => ({
      title: album.name,
      dataIndex: album.id,
      key: album.id,
    })),
  ];

  const dataSource = [
    {
      key: "artwork",
      metric: "Artwork",
      ...Object.fromEntries(
        compareAlbums.map((a) => [
          a.id,
          <img
            key={a.id}
            src={a.artwork}
            alt={a.name}
            style={{
              width: 84,
              height: 84,
              borderRadius: 10,
              objectFit: "cover",
            }}
          />,
        ])
      ),
    },
    {
      key: "artist",
      metric: "Artist",
      ...Object.fromEntries(compareAlbums.map((a) => [a.id, a.artist])),
    },
    {
      key: "rank",
      metric: "Chart Rank",
      ...Object.fromEntries(
        compareAlbums.map((a) => [
          a.id,
          <Tag key={a.id} color="geekblue">
            #{a.rank}
          </Tag>,
        ])
      ),
    },
    {
      key: "price",
      metric: "Album Price",
      ...Object.fromEntries(
        compareAlbums.map((a) => [a.id, <strong key={a.id}>{a.price}</strong>])
      ),
    },
    {
      key: "tracks",
      metric: "Track Count",
      ...Object.fromEntries(
        compareAlbums.map((a) => [a.id, `${a.trackCount} tracks`])
      ),
    },
    {
      key: "costPerTrack",
      metric: "Cost / Track",
      ...Object.fromEntries(
        compareAlbums.map((a) => [
          a.id,
          a.trackCount > 0
            ? `$${(a.priceAmount / a.trackCount).toFixed(2)} / track`
            : "N/A",
        ])
      ),
    },
    {
      key: "genre",
      metric: "Genre",
      ...Object.fromEntries(compareAlbums.map((a) => [a.id, a.genre])),
    },
    {
      key: "releaseDate",
      metric: "Release Date",
      ...Object.fromEntries(compareAlbums.map((a) => [a.id, a.releaseDate])),
    },
  ];

  return (
    <>
      <div
        style={{
          position: "fixed",
          bottom: 16,
          left: "50%",
          transform: "translateX(-50%)",
          width: "max-content",
          maxWidth: "calc(100vw - 24px)",
          background: "#141824",
          border: "1px solid #10b981",
          borderRadius: 999,
          padding: "8px 14px",
          boxShadow: "0 12px 30px rgba(0, 0, 0, 0.65)",
          zIndex: 40,
        }}
      >
        <Space size={10} align="center" style={{ flexWrap: "nowrap" }}>
          <SwapOutlined
            style={{ color: "#10b981", fontSize: 16, flexShrink: 0 }}
          />
          <Text style={{ whiteSpace: "nowrap", fontSize: 13 }}>
            <strong>{compareAlbums.length}</strong>/3 selected
          </Text>
          <Button
            type="primary"
            size="small"
            disabled={compareAlbums.length < 2}
            style={{
              background: "#10b981",
              borderColor: "#10b981",
              color: "#042f2e",
              fontWeight: 700,
              whiteSpace: "nowrap",
            }}
            onClick={() => setIsCompareModalOpen(true)}
          >
            Compare
          </Button>
          <Button
            type="text"
            size="small"
            onClick={clearCompare}
            style={{ padding: "0 6px", whiteSpace: "nowrap" }}
          >
            Clear
          </Button>
        </Space>
      </div>

      <Modal
        title="Side-by-Side Album Comparison"
        open={isCompareModalOpen}
        onCancel={() => setIsCompareModalOpen(false)}
        footer={null}
        width={860}
        centered
      >
        <Table
          columns={columns}
          dataSource={dataSource}
          pagination={false}
          scroll={{ x: 600 }}
          size="middle"
        />
      </Modal>
    </>
  );
}
