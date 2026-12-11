import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BookSpace — Digital Recommendation Library",
  description:
    "Final project for the Introduction to Web Design course: a searchable catalogue of classic books with a personal reading list.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-paper text-ink antialiased">{children}</body>
    </html>
  );
}
