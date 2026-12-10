import type { Metadata } from "next";
import { Figtree, Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { site } from "@/content/site";
import "./globals.css";

// Open-source stand-ins for Arc's commercial typefaces:
// Marlin Soft SQ -> Figtree, ABC Oracle -> Newsreader,
// ABC Favorit Mono -> JetBrains Mono. Inter is used as specified.
const display = Figtree({ variable: "--font-display", subsets: ["latin"] });
const dek = Newsreader({ variable: "--font-dek", subsets: ["latin"] });
const body = Inter({ variable: "--font-body", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: `${site.name} · ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description:
    "A junior web developer portfolio that shows the code and the AI workflow behind it.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${dek.variable} ${body.variable} ${mono.variable}`}
    >
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
