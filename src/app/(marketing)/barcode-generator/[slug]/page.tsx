import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BarcodePageView, barcodePath } from "@/components/sections/barcode-page";
import { BARCODE_PAGES, barcodePageBySlug } from "@/content/barcodes";

export const dynamicParams = false;
export const generateStaticParams = () => BARCODE_PAGES.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = barcodePageBySlug((await params).slug);
  if (!p) return {};
  const url = barcodePath(p);
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: url },
    openGraph: { title: p.title, description: p.description, url, images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  };
}

export default async function BarcodeTypePage({ params }: { params: Promise<{ slug: string }> }) {
  const p = barcodePageBySlug((await params).slug);
  if (!p) notFound();
  return <BarcodePageView page={p} />;
}
