import type { Metadata } from "next";
import { Baloo_2, Hind, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";

// Baloo 2 (headings) and Hind (body) both come from South Asian type foundries.
const display = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const body = Hind({
  variable: "--font-hind",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const urdu = Noto_Nastaliq_Urdu({
  variable: "--font-urdu",
  subsets: ["arabic"],
  weight: ["400", "700"],
});

const description =
  "Turn your keywords into a content plan and ready-to-post SEO articles, in English or Urdu. Built for small businesses.";

export const metadata: Metadata = {
  title: "AsanSEO: SEO made easy for small businesses",
  description,
  applicationName: "AsanSEO",
  // Link previews (WhatsApp, LinkedIn, Slack) when the demo link is shared.
  openGraph: { title: "AsanSEO", description, type: "website", siteName: "AsanSEO" },
  twitter: { card: "summary", title: "AsanSEO", description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${urdu.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
