import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "LaunchForge — Production-ready SaaS starter",
    template: "%s · LaunchForge",
  },
  description: "An open-source SaaS starter with authentication, teams, roles, billing, email, uploads, jobs, audit logs, and testing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
