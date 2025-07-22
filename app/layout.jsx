"use client";

import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>Wekeza - SACCOs Management Platform</title>
        <meta name="description" content="Manage your SACCOs" />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
