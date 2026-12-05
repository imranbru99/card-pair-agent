import type { Metadata } from "next";
import Script from "next/script";
import { publicBrand } from "@/lib/settings";
import "./globals.css";

export const dynamic = "force-dynamic";

const fallbackDescription =
  "Card Pair is a cream flashcard with a navy phonetic line. An editor types a phrase and a hint. A learner marks each flip heard or again. There is no microphone and no pronunciation engine.";

export async function generateMetadata(): Promise<Metadata> {
  let company = "Card Pair";
  try {
    company = (await publicBrand()).companyName;
  } catch {
    company = "Card Pair";
  }
  return {
    metadataBase: new URL(process.env.APP_URL || "http://localhost:3000"),
    title: { default: `${company} · Phrase and phonetic line`, template: `%s · ${company}` },
    description: fallbackDescription,
    applicationName: company,
    openGraph: {
      type: "website",
      siteName: company,
      title: `${company} · Phrase and phonetic line`,
      description: fallbackDescription,
    },
    twitter: { card: "summary", title: `${company} · Phrase and phonetic line`, description: fallbackDescription },
    robots: { index: true, follow: true },
  };
}

const themeBoot = `(function(){try{var k="cardpair-theme";var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body>
        <Script id="theme-boot" strategy="beforeInteractive">
          {themeBoot}
        </Script>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
