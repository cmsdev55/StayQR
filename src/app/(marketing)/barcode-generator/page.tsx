import type { Metadata } from "next";
import { BarcodePageView } from "@/components/sections/barcode-page";
import { BARCODE_HUB as P } from "@/content/barcodes";

export const metadata: Metadata = {
  title: { absolute: P.title },
  description: P.description,
  alternates: { canonical: "/barcode-generator" },
  openGraph: { title: P.title, description: P.description, url: "/barcode-generator", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};

export default function BarcodeGeneratorPage() {
  return <BarcodePageView page={P} />;
}
