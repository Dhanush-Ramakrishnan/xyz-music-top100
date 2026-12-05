"use client";

import React, { useEffect, useState } from "react";
import {
  Modal,
  Row,
  Col,
  Typography,
  Tag,
  Button,
  Space,
  Divider,
  List,
  Spin,
} from "antd";
import {
  ExportOutlined,
  HeartFilled,
  HeartOutlined,
  CalendarOutlined,
  CustomerServiceOutlined,
} from "@ant-design/icons";
import { useAlbums } from "../context/AlbumContext";
import { fetchAlbumTracks } from "../services/itunesApi";

const { Title, Text, Paragraph } = Typography;

export default function AlbumModal() {
  const { activeAlbum, setActiveAlbum, favorites, toggleFavorite } =
    useAlbums();

  const [tracks, setTracks] = useState([]);
  const [loadingTracks, setLoadingTracks] = useState(false);

  useEffect(() => {
    if (!activeAlbum) {
      setTracks([]);
      return;
    }

    let isMounted = true;
    setLoadingTracks(true);

    fetchAlbumTracks(activeAlbum.id)
      .then((songList) => {
        if (isMounted) setTracks(songList);
      })
      .catch(() => {
        if (isMounted) setTracks([]);
      })
      .finally(() => {
        if (isMounted) setLoadingTracks(false);
      });

    return () => {
      isMounted = false;
    };
  }, [activeAlbum]);

  if (!activeAlbum) return null;

  const isFav = favorites.includes(activeAlbum.id);

  return (
    <Modal
      open={Boolean(activeAlbum)}
      onCancel={() => setActiveAlbum(null)}
      footer={null}
      width={720}
      centered
    >
      <Row gutter={[20, 20]} align="middle" style={{ marginTop: 8 }}>
        <Col xs={24} sm={9}>
          <img
            src={activeAlbum.artwork}
            alt={activeAlbum.name}
            style={{ width: "100%", borderRadius: 12, display: "block" }}
          />
        </Col>

        <Col xs={24} sm={15}>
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
            <Tag color="purple">{activeAlbum.genre}</Tag>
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
            style={{ fontSize: 12, marginBottom: 14 }}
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

      <Divider style={{ margin: "18px 0 12px" }}>
        <Text type="secondary" style={{ fontSize: 12 }}>
          {loadingTracks
            ? "Loading Tracklist..."
            : `Album Tracklist (${
                tracks.length || activeAlbum.trackCount
              } Tracks)`}
        </Text>
      </Divider>

      {loadingTracks ? (
        <div style={{ textAlign: "center", padding: "24px 0" }}>
          <Spin size="small" />
        </div>
      ) : tracks.length === 0 ? (
        <Text
          type="secondary"
          style={{ display: "block", textAlign: "center", padding: "12px 0" }}
        >
          Tracklist details are unavailable for this release.
        </Text>
      ) : (
        <div style={{ maxHeight: 240, overflowY: "auto", paddingRight: 4 }}>
          <List
            size="small"
            dataSource={tracks}
            renderItem={(track) => (
              <List.Item
                style={{ padding: "8px 12px" }}
                actions={[
                  <Text key="dur" type="secondary" style={{ fontSize: 12 }}>
                    {track.duration}
                  </Text>,
                ]}
              >
                <Space size={12} style={{ minWidth: 0 }}>
                  <Text type="secondary" style={{ width: 24, fontSize: 12 }}>
                    {track.trackNumber}.
                  </Text>
                  <div style={{ minWidth: 0 }}>
                    <Text
                      ellipsis
                      style={{
                        display: "block",
                        maxWidth: 420,
                        color: "#f8fafc",
                      }}
                    >
                      {track.trackName}
                    </Text>
                    {track.artistName !== activeAlbum.artist && (
                      <Text
                        type="secondary"
                        style={{ fontSize: 11, display: "block" }}
                      >
                        {track.artistName}
                      </Text>
                    )}
                  </div>
                </Space>
              </List.Item>
            )}
          />
        </div>
      )}
    </Modal>
  );
}
