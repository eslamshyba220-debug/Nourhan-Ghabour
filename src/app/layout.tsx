import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ghabour Designs | Nourhan Ghabour",
  description: "Creative visual identity & graphic design studio by Nourhan Ghabour",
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