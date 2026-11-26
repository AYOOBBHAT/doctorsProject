import type { Metadata } from "next";

/**
 * Minimal root layout for Sanity Studio.
 * Intentionally isolated from the public website chrome, fonts, and styles.
 */
export const metadata: Metadata = {
  title: "Studio | The Surgeon House",
  robots: {
    index: false,
    follow: false,
  },
};

export default function StudioRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
