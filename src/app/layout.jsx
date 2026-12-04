import React from "react";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import Providers from "../components/Providers";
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
          <Providers>{children}</Providers>
        </AntdRegistry>
      </body>
    </html>
  );
}
