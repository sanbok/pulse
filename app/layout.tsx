import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pulse",
  description: "AI-generated release notes and changelogs for software teams",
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
