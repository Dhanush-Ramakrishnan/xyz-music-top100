"use client";

import React from "react";
import { Modal, Row, Col, Typography, Tag, Button, Space, Divider } from "antd";
import {
  ExportOutlined,
  HeartFilled,
  HeartOutlined,
  CalendarOutlined,
  CustomerServiceOutlined,
} from "@ant-design/icons";
import { useAlbums } from "../context/AlbumContext";

const { Title, Text, Paragraph } = Typography;

export default function AlbumModal() {
  const { activeAlbum, setActiveAlbum, favorites, toggleFavorite } =
    useAlbums();

  if (!activeAlbum) return null;

  const isFav = favorites.includes(activeAlbum.id);

  return (
    <Modal
      open={Boolean(activeAlbum)}
      onCancel={() => setActiveAlbum(null)}
      footer={null}
      width={680}
      centered
    >
      <Row gutter={[20, 20]} align="middle" style={{ marginTop: 8 }}>
        <Col xs={24} sm={10}>
          <img
            src={activeAlbum.artwork}
            alt={activeAlbum.name}
            style={{ width: "100%", borderRadius: 12, display: "block" }}
          />
        </Col>

        <Col xs={24} sm={14}>
          <Tag color="geekblue" style={{ marginBottom: 8 }}>
            Chart Rank #{activeAlbum.rank}
          </Tag>
          <Title level={4} style={{ margin: "0 0 4px" }}>
            {activeAlbum.name}
          </Title>
          <Text style={{ color: "#818cf8", fontSize: 16, fontWeight: 500 }}>
            {activeAlbum.artist}
          </Text>

          <Divider style={{ margin: "12px 0" }} />

          <Space
            direction="vertical"
            size={6}
            style={{ width: "100%", marginBottom: 12 }}
          >
            <Text type="secondary">
              <Tag color="purple">{activeAlbum.genre}</Tag>
            </Text>
            <Text type="secondary">
              <CustomerServiceOutlined style={{ marginRight: 8 }} />
              {activeAlbum.trackCount} Tracks &bull;{" "}
              <strong style={{ color: "#fff" }}>{activeAlbum.price}</strong>
            </Text>
            <Text type="secondary">
              <CalendarOutlined style={{ marginRight: 8 }} />
              Released: {activeAlbum.releaseDate}
            </Text>
          </Space>

          <Paragraph
            type="secondary"
            style={{ fontSize: 12, marginBottom: 16 }}
          >
            {activeAlbum.rights}
          </Paragraph>

          <Space wrap>
            <Button
              type="primary"
              icon={<ExportOutlined />}
              href={activeAlbum.appleMusicUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Apple Music
            </Button>
            <Button
              danger={isFav}
              icon={isFav ? <HeartFilled /> : <HeartOutlined />}
              onClick={() => toggleFavorite(activeAlbum.id)}
            >
              {isFav ? "Saved" : "Save"}
            </Button>
          </Space>
        </Col>
      </Row>
    </Modal>
  );
}
