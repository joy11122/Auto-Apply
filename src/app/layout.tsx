import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Auto-Apply — Your AI Job Search Assistant",
    template: "%s | Auto-Apply",
  },
  description:
    "Discover relevant jobs in Bangladesh, organize applications, and track your job search with AI assistance.",
  applicationName: "Auto-Apply",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#080d19",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}