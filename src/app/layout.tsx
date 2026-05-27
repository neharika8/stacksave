import "./globals.css";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "StackSave",
  description:
    "Reduce AI tool spend without reducing output.",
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