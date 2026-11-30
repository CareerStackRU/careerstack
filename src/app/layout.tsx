import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AIBubble from "@/components/AIBubble";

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

/** Applies the saved theme before first paint (no flash). */
const themeInitScript = `try{var t=localStorage.getItem("cs-theme")||"system";var d=t==="dark"||(t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d){document.documentElement.classList.add("dark");}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <Header />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
        <AIBubble />
      </body>
    </html>
  );
}
