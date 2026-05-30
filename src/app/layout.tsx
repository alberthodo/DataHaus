import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DataHaus — Product Intelligence",
  description: "Reddit-powered AI analyst for founders",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
