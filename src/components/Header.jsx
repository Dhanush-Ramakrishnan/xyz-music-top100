"use client";

import React from "react";
import { Layout, Typography, Badge, Space, Tag, Button, Grid } from "antd";
import {
  CustomerServiceOutlined,
  HeartFilled,
  BarChartOutlined,
} from "@ant-design/icons";
import { useAlbums } from "../context/AlbumContext";

const { Header: AntHeader } = Layout;
const { Title, Text } = Typography;
const { useBreakpoint } = Grid;

export default function Header() {
  const {
    albums,
    filteredAlbums,
    favorites,
    setIsInsightsOpen,
    setIsWrappedOpen,
  } = useAlbums();

  const screens = useBreakpoint();
  // Default to desktop layout until client breakpoint hydrates
  const isMobile = screens.xs && !screens.sm;

  return (
    <AntHeader
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: "#141824",
        borderBottom: "1px solid #2a3143",
        padding: isMobile ? "10px 16px" : "0 24px",
        height: isMobile ? "auto" : 68,
        lineHeight: "normal",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        style={{
          maxWidth: 1360,
          width: "100%",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: isMobile ? 10 : 16,
        }}
      >
        {/* Brand Section */}
        <Space size={8} align="center" style={{ flexShrink: 0 }}>
          <CustomerServiceOutlined
            style={{ fontSize: isMobile ? 22 : 26, color: "#6366f1" }}
          />
          <Title
            level={4}
            style={{
              margin: 0,
              fontSize: isMobile ? 18 : 20,
              letterSpacing: "-0.02em",
              whiteSpace: "nowrap",
            }}
          >
            XYZ Music
          </Title>
          <Tag
            color="geekblue"
            style={{ fontWeight: 600, margin: 0, whiteSpace: "nowrap" }}
          >
            TOP {albums.length || 100}
          </Tag>
        </Space>

        {/* Action Controls */}
        <Space
          size={isMobile ? 8 : 14}
          wrap
          style={{
            justifyContent: isMobile ? "space-between" : "flex-end",
            width: isMobile ? "100%" : "auto",
          }}
        >
          {!isMobile && (
            <Text type="secondary" style={{ whiteSpace: "nowrap" }}>
              Showing{" "}
              <strong style={{ color: "#fff" }}>{filteredAlbums.length}</strong>{" "}
              albums
            </Text>
          )}

          <Space size={8}>
            <Button
              icon={<BarChartOutlined />}
              onClick={() => setIsInsightsOpen(true)}
              size={isMobile ? "small" : "middle"}
            >
              Insights
            </Button>

            <Button
              type="primary"
              size={isMobile ? "small" : "middle"}
              onClick={() => setIsWrappedOpen(true)}
              style={{
                background: "linear-gradient(90deg, #6366f1, #ec4899)",
                border: "none",
                fontWeight: 600,
              }}
            >
              2026 Wrapped
            </Button>
          </Space>

          <Badge
            count={favorites.length}
            showZero
            color="#f43f5e"
            offset={[-2, 2]}
          >
            <HeartFilled
              style={{ fontSize: 18, color: "#f43f5e", paddingRight: 6 }}
            />
          </Badge>
        </Space>
      </div>
    </AntHeader>
  );
}
