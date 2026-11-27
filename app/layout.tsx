import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Social Web Solution", description: "Social marketing services and panel rentals." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
