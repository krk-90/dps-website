import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GalleryDetailPageContent } from "@/components/gallery-detail-page-content";
import { galleryItems } from "@/data/gallery";

type GalleryDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return galleryItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: GalleryDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = galleryItems.find((galleryItem) => galleryItem.slug === slug);

  return { title: item?.title.en ?? "Gallery" };
}

export default async function GalleryDetailPage({ params }: GalleryDetailPageProps) {
  const { slug } = await params;
  const item = galleryItems.find((galleryItem) => galleryItem.slug === slug);

  if (!item) notFound();

  return <GalleryDetailPageContent item={item} />;
}
