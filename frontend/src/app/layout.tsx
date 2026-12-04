import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const SITE_URL = "https://kramly.pages.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Kramly — 1-Click GTU Exam Prep & PYQ Launcher | By Krish Ujeniya",
  description:
    "Kramly by Krish Ujeniya (krishujeniya): 1-click GTU exam-prep launcher and Gemini skill. Maps GTU past papers (PYQs) to syllabus units, ranks repeated questions, and generates offline 7-mark HTML study notes.",
  keywords: [
    "kramly",
    "krishujeniya",
    "Krish Ujeniya",
    "GTU",
    "GTU PYQ",
    "GTU exam prep",
    "GTU study notes",
    "Gujarat Technological University",
    "GTU past papers",
    "Gemini skill",
  ],
  authors: [{ name: "Krish Ujeniya", url: "https://github.com/krishujeniya" }],
  creator: "Krish Ujeniya",
  publisher: "Krish Ujeniya",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Kramly — 1-Click GTU Exam Prep | By Krish Ujeniya",
    description:
      "Launch Kramly in Gemini with any GTU subject code to get ranked PYQ_List.md, offline 7-mark HTML study notes, formula sheets, and mock papers.",
    siteName: "Kramly",
  },
  twitter: {
    card: "summary",
    title: "Kramly — 1-Click GTU Exam Prep | By Krish Ujeniya",
    description:
      "1-click GTU exam-prep launcher & Gemini skill by Krish Ujeniya (krishujeniya).",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Kramly",
      alternateName: "kramly",
      url: SITE_URL,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      description:
        "1-click GTU (Gujarat Technological University) smart exam-prep launcher and Gemini skill that maps PYQs to syllabus units and generates offline 7-mark HTML study notes.",
      author: {
        "@type": "Person",
        name: "Krish Ujeniya",
        alternateName: "krishujeniya",
        url: "https://github.com/krishujeniya",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Kramly by Krish Ujeniya?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Kramly is a 1-click GTU exam-prep skill and web launcher created by Krish Ujeniya (krishujeniya) that collects GTU past papers, maps questions to syllabus units, ranks repeated questions, and generates offline 7-mark HTML study notes.",
          },
        },
        {
          "@type": "Question",
          name: "How do I use Kramly for a GTU subject?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Enter your GTU subject code (such as 3171003 or BE03000021) on kramly.pages.dev and click Run Kramly in Gemini.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
