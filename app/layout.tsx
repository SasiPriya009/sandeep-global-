import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sandeep Global | Global Sourcing & Trade",
  description:
    "Coordinate global sourcing, freight, and cross-border trade with Sandeep Global.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
