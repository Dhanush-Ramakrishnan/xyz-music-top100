"use client";

import React from "react";
import { Typography, Button, Space, Tag } from "antd";
import { HistoryOutlined, DeleteOutlined } from "@ant-design/icons";
import { useAlbums } from "../context/AlbumContext";

const { Text } = Typography;

export default function RecentlyViewed() {
  const { recentlyViewedAlbums, openAlbumDetails, clearRecentlyViewed } =
    useAlbums();

  if (recentlyViewedAlbums.length === 0) return null;

  return (
    <section
      aria-label="Recently viewed albums"
      style={{
        maxWidth: 1360,
        margin: "20px auto 0",
        padding: "0 24px",
      }}
    >
      <div
        style={{
          background: "#141824",
          border: "1px solid #2a3143",
          borderRadius: 12,
          padding: "12px 16px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 10,
          }}
        >
          <Space size={8}>
            <HistoryOutlined style={{ color: "#818cf8" }} />
            <Text strong style={{ fontSize: 13 }}>
              Recently Viewed
            </Text>
          </Space>

          <Button
            type="text"
            size="small"
            icon={<DeleteOutlined />}
            onClick={clearRecentlyViewed}
            style={{ color: "#94a3b8", fontSize: 12 }}
          >
            Clear
          </Button>
        </div>

        <div
          style={{
            display: "flex",
            gap: 12,
            overflowX: "auto",
            paddingBottom: 4,
          }}
        >
          {recentlyViewedAlbums.map((album) => (
            <div
              key={album.id}
              onClick={() => openAlbumDetails(album)}
              style={{
                flex: "0 0 190px",
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: "#1a1f2e",
                border: "1px solid #2a3143",
                borderRadius: 10,
                padding: 8,
                cursor: "pointer",
              }}
            >
              <img
                src={album.thumbnail || album.artwork}
                alt={album.name}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 6,
                  objectFit: "cover",
                  flexShrink: 0,
                }}
              />
              <div style={{ minWidth: 0, flex: 1 }}>
                <Tag
                  color="geekblue"
                  style={{ fontSize: 10, lineHeight: "16px", marginBottom: 2 }}
                >
                  #{album.rank}
                </Tag>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {album.name}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: "#94a3b8",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {album.artist}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
