import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "WORLCORE AMBUSH | Market Intelligence", description: "Trading alert intelligence dashboard — alert-only demo." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
