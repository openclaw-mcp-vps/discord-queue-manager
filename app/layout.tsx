import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discord Queue Manager — FIFO Support Queue Bot",
  description: "Discord bot that manages help queues with ticket assignment, wait times, and volunteer scheduling for servers with 1000+ members."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d46dd0a6-349f-4d1b-abd0-66f9ead7c776"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
