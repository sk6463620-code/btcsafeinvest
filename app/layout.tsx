import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bitfolio | Bitcoin Portfolio Tracker",
  description: "Track your Bitcoin holdings in real time."
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
