import "../styles/globals.css";
import "aos/dist/aos.css";
import type { AppProps } from "next/app";
import Head from "next/head";
import { Inter, Roboto_Mono, Sora } from "next/font/google";
import { useEffect, useRef } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-roboto-mono",
  display: "swap",
});

const SITE_TITLE = "Kajal Rekha — Full-Stack Developer";
const SITE_DESCRIPTION =
  "Full-Stack Developer specializing in MERN, Next.js, and TypeScript. Explore projects, technical skills, GitHub work, and get in touch.";
const OG_IMAGE =
  "https://res.cloudinary.com/dh0ado2ir/image/upload/v1683005288/her_o2_msb5gs.jpg";

export default function App({ Component, pageProps, router }: AppProps) {
  const aosInitialized = useRef(false);

  useEffect(() => {
    let isActive = true;
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let handleLoad: (() => void) | null = null;

    import("aos").then(({ default: AOS }) => {
      if (!isActive) {
        return;
      }

      if (!aosInitialized.current) {
        AOS.init({
          duration: 750,
          easing: "ease-out-cubic",
          once: true,
          offset: 40,
        });
        aosInitialized.current = true;
      }

      AOS.refreshHard();

      handleLoad = () => {
        if (isActive) AOS.refresh();
      };
      window.addEventListener("load", handleLoad);

      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(() => {
          if (resizeTimer) clearTimeout(resizeTimer);
          resizeTimer = setTimeout(() => {
            if (isActive) AOS.refresh();
          }, 150);
        });
        resizeObserver.observe(document.body);
      }
    });

    return () => {
      isActive = false;
      if (resizeTimer) clearTimeout(resizeTimer);
      if (resizeObserver) resizeObserver.disconnect();
      if (handleLoad) window.removeEventListener("load", handleLoad);
    };
  }, [router.asPath]);

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{SITE_TITLE}</title>
        <meta name="description" content={SITE_DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={SITE_TITLE} />
        <meta property="og:description" content={SITE_DESCRIPTION} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SITE_TITLE} />
        <meta name="twitter:description" content={SITE_DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGE} />
      </Head>
      <div
        className={`${inter.variable} ${sora.variable} ${robotoMono.variable} flex min-h-screen flex-col overflow-x-clip font-body`}
      >
        <Navbar />
        <div className="flex-1">
          <Component {...pageProps} />
        </div>
        <Footer />
      </div>
    </>
  );
}
