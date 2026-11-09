import type { Metadata } from "next";
import { Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "The AB Agency — Content that people actually watch",
  description:
    "Content studio for coaches, real estate and hospitality brands in France, Dubai and the Arab world: scripts, short-form video, social media, websites and AI agents.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${mono.variable} scroll-smooth`}
    >
      <body className="overflow-x-hidden bg-paper font-sans text-base text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
