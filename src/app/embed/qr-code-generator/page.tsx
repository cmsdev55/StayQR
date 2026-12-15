import type { Metadata } from "next";
import { GeneratorApp } from "@/components/sections/generator-app";
import { qrMatrix } from "@/lib/qr";
import { qrType } from "@/lib/qr-types";
import { SITE_URL } from "@/lib/site";

/**
 * The generator widget other sites put in an iframe (snippet on /embed-qr-code-generator). It sits outside the
 * (marketing) group, so it has no header, footer, ads or Clarity; next.config.mjs lets any site frame /embed/*.
 * Light by default so it fits most host pages; ?theme=dark switches it.
 */
export const metadata: Metadata = {
  title: { absolute: "Free QR code generator · EndureQR" },
  description: "Free QR code generator widget by EndureQR. No sign-up, no watermark.",
  robots: { index: false, follow: true },
};

// runs before the widget paints; it doesn't touch the visitor's saved theme for endureqr.com itself
const embedTheme = `(function(){try{var q=new URLSearchParams(location.search).get('theme');document.documentElement.dataset.theme=q==='dark'?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}})()`;

export default function EmbedGeneratorPage() {
  const placeholder = qrMatrix(qrType("url")!.defaults.url, 0).map((r) => r.map((on) => (on ? "1" : "0")).join(""));
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: embedTheme }} />
      <main className="mx-auto max-w-[1100px] px-3 py-4 sm:px-4">
        <h1 className="sr-only">Free QR code generator</h1>
        <GeneratorApp placeholder={placeholder} embedded />
        <p className="mt-4 text-center text-[12px] text-fg-subtle">
          Made with{" "}
          <a href={`${SITE_URL}/`} target="_blank" rel="noopener" className="font-medium text-fg-muted underline decoration-line-strong underline-offset-4 hover:text-fg">
            EndureQR
          </a>
          {" · "}free, no sign-up, nothing leaves your browser
        </p>
      </main>
    </>
  );
}
