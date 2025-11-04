import "./globals.css";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Header from "../components/Header";
import Footer from "../components/Footer";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

export const metadata: Metadata = {
  title: "Sahukar Group ? All Problem, One Solution",
  description:
    "Official website of Sahukar Group. Professional, trustworthy services in Indore & beyond.",
  metadataBase: new URL("https://agentic-2b576318.vercel.app"),
  openGraph: {
    title: "Sahukar Group",
    description: "All Problem, One Solution ? Sahukar Group. Connect Me.",
    url: "https://agentic-2b576318.vercel.app",
    siteName: "Sahukar Group",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sahukar Group",
    description: "All Problem, One Solution.",
  },
  keywords: [
    "Sahukar Group",
    "Indore services",
    "business solutions",
    "Krishna Sahukar",
    "Madhya Pradesh",
  ],
  authors: [{ name: "Sahukar Group" }],
  applicationName: "Sahukar Group",
  robots: { index: true, follow: true },
  category: "Business",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="bg-brand-black text-white antialiased">
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
