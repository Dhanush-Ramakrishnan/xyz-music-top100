"use client";

import React, { useMemo } from "react";
import {
  Drawer,
  Row,
  Col,
  Card,
  Statistic,
  Progress,
  Typography,
  Divider,
  Tag,
  Space,
} from "antd";
import {
  BarChartOutlined,
  DollarOutlined,
  TrophyOutlined,
  FireOutlined,
} from "@ant-design/icons";
import { useAlbums } from "../context/AlbumContext";

const { Text, Title } = Typography;

export default function InsightsDrawer() {
  const { albums, isInsightsOpen, setIsInsightsOpen, openAlbumDetails } =
    useAlbums();

  const stats = useMemo(() => {
    if (!albums || albums.length === 0) return null;

    const pricedAlbums = albums.filter((a) => a.priceAmount > 0);
    const totalPrice = pricedAlbums.reduce((sum, a) => sum + a.priceAmount, 0);
    const avgPrice = pricedAlbums.length ? totalPrice / pricedAlbums.length : 0;

    const totalTracks = albums.reduce((sum, a) => sum + a.trackCount, 0);
    const avgTracks = Math.round(totalTracks / albums.length);

    // Best Value (lowest cost per track among albums with >= 5 tracks)
    const eligibleForValue = albums.filter(
      (a) => a.priceAmount > 0 && a.trackCount >= 5
    );
    const bestValueAlbum = [...eligibleForValue].sort(
      (a, b) => a.priceAmount / a.trackCount - b.priceAmount / b.trackCount
    )[0];

    // Highest & Lowest Priced Albums
    const sortedByPrice = [...pricedAlbums].sort(
      (a, b) => a.priceAmount - b.priceAmount
    );
    const cheapestAlbum = sortedByPrice[0];
    const priciestAlbum = sortedByPrice[sortedByPrice.length - 1];

    // Genre Distribution (Top 6)
    const genreCounts = albums.reduce((acc, album) => {
      acc[album.genre] = (acc[album.genre] || 0) + 1;
      return acc;
    }, {});

    const topGenres = Object.entries(genreCounts)
      .map(([genre, count]) => ({
        genre,
        count,
        percent: Math.round((count / albums.length) * 100),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    // Release Era Split (2026 New Releases vs Catalog Classics)
    const currentYearCount = albums.filter((a) =>
      String(a.releaseDate).includes("2026")
    ).length;
    const classicCount = albums.length - currentYearCount;

    return {
      avgPrice,
      avgTracks,
      bestValueAlbum,
      cheapestAlbum,
      priciestAlbum,
      topGenres,
      currentYearCount,
      classicCount,
    };
  }, [albums]);

  return (
    <Drawer
      title={
        <Space>
          <BarChartOutlined style={{ color: "#6366f1" }} />
          <span>Top 100 Chart Insights</span>
        </Space>
      }
      placement="right"
      width={460}
      open={isInsightsOpen}
      onClose={() => setIsInsightsOpen(false)}
    >
      {!stats ? (
        <Text type="secondary">Loading chart analytics...</Text>
      ) : (
        <>
          {/* Key Pricing & Track Averages */}
          <Row gutter={[12, 12]}>
            <Col span={12}>
              <Card
                size="small"
                style={{ background: "#1a1f2e", borderColor: "#2a3143" }}
              >
                <Statistic
                  title="Avg. Album Price"
                  value={stats.avgPrice}
                  precision={2}
                  prefix={<DollarOutlined />}
                  styles={{ content: { color: "#10b981", fontSize: 22 } }}
                />
              </Card>
            </Col>
            <Col span={12}>
              <Card
                size="small"
                style={{ background: "#1a1f2e", borderColor: "#2a3143" }}
              >
                <Statistic
                  title="Avg. Track Count"
                  value={stats.avgTracks}
                  suffix="tracks"
                  styles={{ content: { color: "#818cf8", fontSize: 22 } }}
                />
              </Card>
            </Col>
          </Row>

          <Divider style={{ margin: "18px 0 14px" }} />

          {/* Genre Breakdown */}
          <Title level={5} style={{ marginBottom: 12 }}>
            Top Genres in Chart
          </Title>
          <Space direction="vertical" size={10} style={{ width: "100%" }}>
            {stats.topGenres.map((item) => (
              <div key={item.genre}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 2,
                  }}
                >
                  <Text style={{ fontSize: 13 }}>{item.genre}</Text>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    {item.count} albums ({item.percent}%)
                  </Text>
                </div>
                <Progress
                  percent={item.percent}
                  showInfo={false}
                  strokeColor="#6366f1"
                  trailColor="#1a1f2e"
                  size="small"
                />
              </div>
            ))}
          </Space>

          <Divider style={{ margin: "18px 0 14px" }} />

          {/* Release Era Breakdown */}
          <Title level={5} style={{ marginBottom: 10 }}>
            New Releases vs. Catalog Classics
          </Title>
          <Row gutter={[12, 12]}>
            <Col span={12}>
              <Card
                size="small"
                style={{ background: "#1a1f2e", borderColor: "#2a3143" }}
              >
                <Space direction="vertical" size={2}>
                  <Tag color="geekblue" icon={<FireOutlined />}>
                    2026 Releases
                  </Tag>
                  <Title level={4} style={{ margin: "4px 0 0" }}>
                    {stats.currentYearCount}%
                  </Title>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    {stats.currentYearCount} of {albums.length} albums
                  </Text>
                </Space>
              </Card>
            </Col>
            <Col span={12}>
              <Card
                size="small"
                style={{ background: "#1a1f2e", borderColor: "#2a3143" }}
              >
                <Space direction="vertical" size={2}>
                  <Tag color="purple">Catalog (Pre-2026)</Tag>
                  <Title level={4} style={{ margin: "4px 0 0" }}>
                    {stats.classicCount}%
                  </Title>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    {stats.classicCount} of {albums.length} albums
                  </Text>
                </Space>
              </Card>
            </Col>
          </Row>

          <Divider style={{ margin: "18px 0 14px" }} />

          {/* Notable Chart Highlights (Clickable to open AlbumModal) */}
          <Title level={5} style={{ marginBottom: 10 }}>
            Chart Highlights
          </Title>
          <Space direction="vertical" size={10} style={{ width: "100%" }}>
            {stats.bestValueAlbum && (
              <Card
                hoverable
                size="small"
                onClick={() => {
                  setIsInsightsOpen(false);
                  openAlbumDetails(stats.bestValueAlbum);
                }}
                style={{ background: "#1a1f2e", borderColor: "#2a3143" }}
              >
                <Space
                  align="center"
                  style={{ width: "100%", justifyContent: "space-between" }}
                >
                  <div style={{ minWidth: 0 }}>
                    <Tag
                      color="green"
                      icon={<TrophyOutlined />}
                      style={{ marginBottom: 4 }}
                    >
                      Best Cost / Track ($
                      {(
                        stats.bestValueAlbum.priceAmount /
                        stats.bestValueAlbum.trackCount
                      ).toFixed(2)}
                      /track)
                    </Tag>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>
                      {stats.bestValueAlbum.name}
                    </div>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {stats.bestValueAlbum.artist} &bull;{" "}
                      {stats.bestValueAlbum.trackCount} tracks (
                      {stats.bestValueAlbum.price})
                    </Text>
                  </div>
                </Space>
              </Card>
            )}

            {stats.cheapestAlbum && (
              <Card
                hoverable
                size="small"
                onClick={() => {
                  setIsInsightsOpen(false);
                  openAlbumDetails(stats.cheapestAlbum);
                }}
                style={{ background: "#1a1f2e", borderColor: "#2a3143" }}
              >
                <Tag color="cyan" style={{ marginBottom: 4 }}>
                  Lowest Priced ({stats.cheapestAlbum.price})
                </Tag>
                <div style={{ fontWeight: 600, fontSize: 13 }}>
                  {stats.cheapestAlbum.name}
                </div>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {stats.cheapestAlbum.artist}
                </Text>
              </Card>
            )}

            {stats.priciestAlbum && (
              <Card
                hoverable
                size="small"
                onClick={() => {
                  setIsInsightsOpen(false);
                  openAlbumDetails(stats.priciestAlbum);
                }}
                style={{ background: "#1a1f2e", borderColor: "#2a3143" }}
              >
                <Tag color="gold" style={{ marginBottom: 4 }}>
                  Highest Priced ({stats.priciestAlbum.price})
                </Tag>
                <div style={{ fontWeight: 600, fontSize: 13 }}>
                  {stats.priciestAlbum.name}
                </div>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {stats.priciestAlbum.artist}
                </Text>
              </Card>
            )}
          </Space>
        </>
      )}
    </Drawer>
  );
}
