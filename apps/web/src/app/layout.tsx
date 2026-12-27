import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "TraceForge",
    template: "%s | TraceForge"
  },
  description: "A self-hosted observability and distributed systems debugging platform built around OpenTelemetry."
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
