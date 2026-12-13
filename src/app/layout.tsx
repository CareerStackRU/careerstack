import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AIBubble from "@/components/AIBubble";
import CookieNotice from "@/components/CookieNotice";
import { ACCENTS } from "@/lib/accent";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CareerStack — Learn. Build. Prove.",
    template: "%s — CareerStack",
  },
  description:
    "CareerStack helps business students turn coursework into real projects, portfolios, and verifiable certificates, starting with Supply Chain at Rutgers.",
};

/**
 * Applies the saved theme and accent before first paint (no flash).
 * Accent values come from the same preset table the Settings picker uses.
 */
const initScript = `try{var t=localStorage.getItem("cs-theme")||"system";var d=t==="dark"||(t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d){document.documentElement.classList.add("dark");}var a=localStorage.getItem("cs-accent");var map=${JSON.stringify(
  Object.fromEntries(
    Object.entries(ACCENTS).map(([key, accent]) => [
      key,
      [accent.primary, accent.bright, accent.light],
    ]),
  ),
)};if(a&&map[a]){var s=document.documentElement.style;s.setProperty("--color-cs-blue",map[a][0]);s.setProperty("--color-cs-bright",map[a][1]);s.setProperty("--color-cs-light",map[a][2]);}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
        <Header />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
        <AIBubble />
        <CookieNotice />
      </body>
    </html>
  );
}
