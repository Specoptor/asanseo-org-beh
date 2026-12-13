import type { Metadata } from "next";
import { Bricolage_Grotesque, Caveat, Instrument_Sans, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";

// Bricolage Grotesque for headings, Instrument Sans for text, and Caveat for
// the handwritten margin notes of the "founder's notebook" look.
const display = Bricolage_Grotesque({
  variable: "--font-head",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const body = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const hand = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const urdu = Noto_Nastaliq_Urdu({
  variable: "--font-urdu",
  subsets: ["arabic"],
  weight: ["400", "700"],
});

const description =
  "You shipped your site. AsanSEO turns the words your first users search for into a content plan and ready-to-post SEO articles, in English or Urdu.";

export const metadata: Metadata = {
  title: "AsanSEO: get your new site found on Google",
  description,
  applicationName: "AsanSEO",
  // Link previews (WhatsApp, LinkedIn, Slack) when the demo link is shared.
  openGraph: { title: "AsanSEO", description, type: "website", siteName: "AsanSEO" },
  twitter: { card: "summary", title: "AsanSEO", description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${hand.variable} ${urdu.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
