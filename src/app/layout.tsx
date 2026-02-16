import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CSV Studio",
  description: "Client-side CSV viewer, editor, and converter",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}