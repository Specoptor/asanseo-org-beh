import type { Metadata } from "next";
import { Geist, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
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
    <html lang="en" className={`${geistSans.variable} ${urdu.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
