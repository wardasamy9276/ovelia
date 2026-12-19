
import { notFound } from "next/navigation";
import ArToolsCatalog from "./ArToolsCatalog";

export const dynamicParams = false;

const AR_TOOLS_CATEGORY_IDS = [
  "all-ar-tools",
  "virtual-product-tryon",
  "product-preview",
  "3d-experience",
  "virtual-fitting-rooms",
  "ar-studio",
  "virtual-makeup-tryon",
  "contact-lens-tryon",
  "eyelashes-tryon",
  "mascara-tryon",
  "eyeliner-tryon",
  "eyeshadow-tryon",
  "lipstick-tryon",
  "foundation-tryon",
  "blush-tryon",
  "hair-color-tryon",
  "hairstyle-tryon",
  "virtual-glasses-tryon",
  "accessories-tryon",
  "jewelry-tryon",
  "virtual-clothing-tryon",
  "shoes-tryon",
  "bags-tryon",
];

export function generateStaticParams() {
  return AR_TOOLS_CATEGORY_IDS.map((id) => ({ id }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ArToolsPage({ params }: PageProps) {
  const { id } = await params;

  if (!AR_TOOLS_CATEGORY_IDS.includes(id)) {
    notFound();
  }

  return <ArToolsCatalog initialCategory={id} />;
}
