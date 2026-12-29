import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SafariPass | Tanzania Bus Booking",
  description: "Compare verified coaches, select seats and book Tanzania bus travel.",
  icons: { icon: "/safaripass-logo.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
