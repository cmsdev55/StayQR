import { Clarity } from "@/components/analytics/clarity";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
// AdSense's site-wide script loads on every public page once the client id is set. Google's site review
// looks for this code on pages that get regular views (support.google.com/adsense/answer/7584263), it powers
// Auto ads after approval, and it carries Google's consent message for EEA/UK and US-state visitors.
const ADS_LIVE = Boolean(ADSENSE_CLIENT);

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
