import Link from "@/components/link";
import { cn } from "@/lib/utils";

/** The free tools that aren't QR types, linked from the home page and the generator hub so each gets in-content links. */
export const MORE_TOOLS: { href: string; name: string; blurb: string }[] = [
  { href: "/barcode-generator", name: "Barcode generator", blurb: "EAN, UPC, ISBN, Code 128 as PNG or SVG." },
  { href: "/qr-code-scanner", name: "QR code scanner", blurb: "Read a code from an image or screenshot." },
  { href: "/qr-code-templates", name: "Printable templates", blurb: "WiFi signs, table tents, review cards." },
  { href: "/qr-code-size-calculator", name: "Size calculator", blurb: "How big to print your code." },
  { href: "/whatsapp-link-generator", name: "WhatsApp link generator", blurb: "A wa.me chat link with your message." },
  { href: "/sample-qr-codes", name: "Sample QR codes", blurb: "Test codes for every type." },
  { href: "/app-download-qr-code", name: "App download QR code", blurb: "One code for the App Store and Google Play." },
  { href: "/bulk-qr-code-generator", name: "Bulk QR codes", blurb: "Hundreds of codes from one CSV." },
];

export function MoreTools({ className }: { className?: string }) {
  return (
    <ul className={cn("grid gap-3 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {MORE_TOOLS.map((t) => (
        <li key={t.href}>
          <Link href={t.href} className="group block h-full rounded-lg border border-line bg-bg-raised p-4 transition-colors hover:border-line-strong">
            <span className="text-body-sm font-semibold text-fg underline decoration-transparent underline-offset-4 group-hover:decoration-line-strong">{t.name}</span>
            <span className="mt-1 block text-[13px] text-fg-muted">{t.blurb}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
