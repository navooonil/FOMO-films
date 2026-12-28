import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FOMO Films — Kolkata",
  description:
    "FOMO Films — Kolkata, India / Film studio. Human filmmaking. Powered by humans.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body id="top" className="cinema">
        {children}
      </body>
    </html>
  );
}
