"use client";

import React from "react";
import { Layout, Typography, Badge, Space, Tag } from "antd";
import { CustomerServiceOutlined, HeartFilled } from "@ant-design/icons";
import { useAlbums } from "../context/AlbumContext";

const { Header: AntHeader } = Layout;
const { Title, Text } = Typography;

export default function Header() {
  const { filteredAlbums, favorites } = useAlbums();

  return (
    <AntHeader
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: "#141824",
        borderBottom: "1px solid #2a3143",
        padding: "0 24px",
        height: 68,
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
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Space size="middle" align="center">
          <CustomerServiceOutlined style={{ fontSize: 26, color: "#6366f1" }} />
          <Title level={4} style={{ margin: 0, letterSpacing: "-0.02em" }}>
            XYZ Music
          </Title>
          <Tag color="geekblue" style={{ fontWeight: 600, margin: 0 }}>
            TOP 100
          </Tag>
        </Space>

        <Space size="large">
          <Text type="secondary">
            Showing{" "}
            <strong style={{ color: "#fff" }}>{filteredAlbums.length}</strong>{" "}
            albums
          </Text>
          <Badge count={favorites.length} showZero color="#f43f5e">
            <HeartFilled
              style={{ fontSize: 18, color: "#f43f5e", paddingRight: 6 }}
            />
          </Badge>
        </Space>
      </div>
    </AntHeader>
  );
}
