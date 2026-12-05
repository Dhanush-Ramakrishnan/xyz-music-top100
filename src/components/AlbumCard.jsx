"use client";

import React from "react";
import { Card, Button, Tag, Tooltip, Typography } from "antd";
import { HeartOutlined, HeartFilled, SwapOutlined } from "@ant-design/icons";
import { useAlbums } from "../context/AlbumContext";

const { Text, Title } = Typography;

export default function AlbumCard({ album }) {
  const {
    favorites,
    toggleFavorite,
    compareIds,
    toggleCompare,
    openAlbumDetails,
  } = useAlbums();

  const isFav = favorites.includes(album.id);
  const isCompared = compareIds.includes(album.id);
  const compareFull = !isCompared && compareIds.length >= 3;

  return (
    <Card
      hoverable
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#1a1f2e",
        borderColor: isCompared ? "#10b981" : "#2a3143",
        overflow: "hidden",
        cursor: "auto",
      }}
      styles={{
        body: {
          padding: 14,
          display: "flex",
          flexDirection: "column",
          flex: 1,
        },
      }}
      cover={
        <div
          onClick={() => openAlbumDetails(album)}
          style={{
            position: "relative",
            aspectRatio: "1 / 1",
            background: "#111520",
            overflow: "hidden",
            cursor: "pointer",
          }}
        >
          <img
            src={album.artwork}
            alt={`${album.name} by ${album.artist}`}
            loading="lazy"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
          <Tag
            color="rgba(11, 13, 19, 0.85)"
            style={{
              position: "absolute",
              top: 10,
              left: 10,
              fontWeight: 700,
              border: "1px solid rgba(255,255,255,0.15)",
              backdropFilter: "blur(4px)",
            }}
          >
            #{album.rank}
          </Tag>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "absolute",
              top: 10,
              right: 10,
              display: "flex",
              gap: 6,
            }}
          >
            <Tooltip
              title={compareFull ? "Max 3 albums selected" : "Compare album"}
            >
              <Button
                shape="circle"
                size="small"
                disabled={compareFull}
                type={isCompared ? "primary" : "default"}
                style={
                  isCompared
                    ? { background: "#10b981", borderColor: "#10b981" }
                    : {}
                }
                icon={<SwapOutlined />}
                onClick={() => toggleCompare(album.id)}
                aria-label={`Compare ${album.name}`}
              />
            </Tooltip>

            <Tooltip
              title={isFav ? "Remove from favorites" : "Save to favorites"}
            >
              <Button
                shape="circle"
                size="small"
                danger={isFav}
                type={isFav ? "primary" : "default"}
                icon={isFav ? <HeartFilled /> : <HeartOutlined />}
                onClick={() => toggleFavorite(album.id)}
                aria-label={`Favorite ${album.name}`}
              />
            </Tooltip>
          </div>
        </div>
      }
    >
      <Title
        level={5}
        ellipsis={{ rows: 2 }}
        onClick={() => openAlbumDetails(album)}
        style={{ margin: "0 0 4px", fontSize: 15, lineHeight: 1.35 }}
      >
        {album.name}
      </Title>

      <Text
        type="secondary"
        ellipsis
        style={{ fontSize: 13, marginBottom: 12 }}
      >
        {album.artist}
      </Text>

      <div
        style={{
          marginTop: "auto",
          paddingTop: 10,
          borderTop: "1px solid #2a3143",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Tag
          color="purple"
          style={{
            maxWidth: 125,
            overflow: "hidden",
            textOverflow: "ellipsis",
            margin: 0,
          }}
        >
          {album.genre}
        </Tag>
        <Text strong>{album.price}</Text>
      </div>
    </Card>
  );
}
