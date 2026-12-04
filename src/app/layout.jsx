import React from "react";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider, theme } from "antd";
import { AlbumProvider } from "../context/AlbumContext";
import "./globals.css";

export const metadata = {
  title: "XYZ Music | Top 100 Albums",
  description: "Discover, filter, and compare the Top 100 Albums on iTunes.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AntdRegistry>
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
        </AntdRegistry>
      </body>
    </html>
  );
}
