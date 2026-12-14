import { Clarity } from "@/components/analytics/clarity";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
// Load AdSense's site-wide script only once an ad slot is configured. Until then it costs every page
// ~230 KB of JS for nothing; ownership stays verified through the google-adsense-account meta tag and ads.txt.
const ADS_LIVE = Boolean(ADSENSE_CLIENT && (process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOOL || process.env.NEXT_PUBLIC_ADSENSE_SLOT_GUIDE));

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* AdSense's site snippet, on public pages only (React hoists it into <head>); a plain tag, as AdSense rejects next/script's data-nscript */}
      {ADS_LIVE && (
        <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`} crossOrigin="anonymous" />
      )}
      <SiteHeader />
      {children}
      <SiteFooter />
      <SmoothScroll />
      <RevealObserver />
      <Clarity />
    </>
  );
}
