import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { isDemo, siteUrl } from "@/config/env";
import { images } from "@/config/images";
import { paletteCss, paletteIds, palettes } from "@/config/palettes";
import { site } from "@/config/site";
import { TRIAL_KEY } from "@/config/trial";
import { createFit } from "@/lib/fit";
import { Studio } from "@/components/demo/studio";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import "./globals.css";

/*
 * To change the typefaces, put their .woff2 files in src/fonts and point to them here.
 * The headlines need a variable font with a width axis ("wdth"), or they can't stretch.
 */
const headline = localFont({
  src: "../fonts/Anybody-Variable.woff2",
  weight: "100 900",
  variable: "--font-headline",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "50% 150%" }],
  adjustFontFallback: false,
});
const body = localFont({
  src: "../fonts/InstrumentSans-Variable.woff2",
  weight: "400 700",
  variable: "--font-body",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name}, kitchens and additions in ${site.contact.city}, ${site.contact.state}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", images: [images.toast.src] },
  // A made-up builder must not turn up in search results.
  robots: isDemo ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: palettes[site.palette].pink };

/* Runs before the first paint. The headlines wait for their typeface, but never for long. */
const wait = `(function(d){d.dataset.fitting="";setTimeout(function(){delete d.dataset.fitting},2500)})(document.documentElement);`;
/* Puts a visitor's own colors there from the start. Demo only. */
const early = `try{var p=new URLSearchParams(location.search).get("palette")||JSON.parse(sessionStorage.getItem("${TRIAL_KEY}")||"{}").palette;if(${JSON.stringify(paletteIds)}.indexOf(p)>-1)document.documentElement.dataset.palette=p}catch(e){}`;
/* Fits every headline as soon as the page and the typeface are there, without waiting for React. */
const fitNow = `(${createFit})().start().finally(function(){delete document.documentElement.dataset.fitting})`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-demo={isDemo ? "" : undefined}
      className={`${headline.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: paletteCss(site.palette, isDemo) }} />
        <script dangerouslySetInnerHTML={{ __html: wait + (isDemo ? early : "") }} />
        <noscript>
          {/* Nobody to do the measuring, so the words squeeze up and wrap instead. */}
          <style>{`.loud .line{white-space:normal;font-stretch:50%}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main"
          className="absolute top-2 left-2 z-50 -translate-y-20 rounded-md bg-ink px-6 py-3 font-bold text-white focus:translate-y-0"
        >
          Skip to the page
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script dangerouslySetInnerHTML={{ __html: fitNow }} />
        {isDemo && <Studio />}
        {site.smoothScroll && <SmoothScroll />}
      </body>
    </html>
  );
}
