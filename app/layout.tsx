import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pet Management",
  description: "Manage your pets' information",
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
