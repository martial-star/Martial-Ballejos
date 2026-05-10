import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atlas — Decide where to make it",
  description:
    "Compare manufacturing cost, lead time and landed margin across China, Portugal, Morocco, Turkey, India and Tunisia in 30 seconds.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  openGraph: {
    title: "Atlas — Decide where to make it",
    description: "Manufacturing cost simulator for fashion brands.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
