"use client";

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>Wekeza - SACCOs Management Platform</title>
        <meta name="description" content="Manage your SACCOs" />
      </head>
      <body>{children}</body>
    </html>
  );
}
