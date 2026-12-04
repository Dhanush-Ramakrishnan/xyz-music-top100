"use client";

import React from "react";
import { ConfigProvider, theme } from "antd";
import { AlbumProvider } from "../context/AlbumContext";

export default function Providers({ children }) {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: "#6366f1",
          colorBgBase: "#0b0d13",
          colorBgContainer: "#141824",
          borderRadius: 10,
        },
      }}
    >
      <AlbumProvider>{children}</AlbumProvider>
    </ConfigProvider>
  );
}
