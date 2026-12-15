
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  icons: {
    icon: "/multizeno.webp",
    shortcut: "/multizeno.webp",
    apple: "/multizeno.webp"
  },
  title: {
    default: "MultiZeno Documentation | MR VG GAMES",
    template: "%s | MultiZeno Docs"
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: "MultiZeno Documentation",
    title: "MultiZeno Documentation",
    description: site.description
  },
  twitter: {
    card: "summary_large_image",
    title: "MultiZeno Documentation",
    description: site.description
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
