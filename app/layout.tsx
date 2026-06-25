import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUXON AURA XR — Interactive spatial product experience",
  description: "A cinematic 3D product launch and live configurator built with Next.js, TypeScript and React Three Fiber.",
  metadataBase: new URL("https://luxon-aura-xr.vercel.app"),
  openGraph: {
    title: "LUXON AURA XR",
    description: "Interactive spatial product experience and configurator.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
