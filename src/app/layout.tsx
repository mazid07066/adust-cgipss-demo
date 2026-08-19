import type { Metadata } from "next";
import "./globals.css";
import CenterHeader from "@/components/center-header";
import SiteFooter from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "ADUST Centers & Institutes",
    template: "%s | ADUST",
  },
  description:
    "Research centers and interdisciplinary institutes of Atish Dipankar University of Science & Technology.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CenterHeader />

        <main>{children}</main>

        <SiteFooter />
      </body>
    </html>
  );
}