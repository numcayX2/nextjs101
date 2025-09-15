// Admin's latout file
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Admin Panel",
    description: "Admin dashboard for managing the application",
};

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
            <body>
                <nav style={{ padding: "1rem", borderBottom: "1px solid #eee" }}>
                    <Link href="/admin">Dashboard</Link> |{" "}
                    <Link href="/admin/users">Users</Link> |{" "}
                    <Link href="/admin/settings">Settings</Link>
                </nav>
                <main style={{ padding: "2rem" }}>{children}</main>
            </body>
        </html>
    );
}