import { notFound } from "next/navigation";
import GlamourLooksCatalog from "./GlamourLooksCatalog";

export const dynamicParams = false;

const GLAMOUR_CATEGORY_IDS = [
  "all-glamour",
  "everyday-look",
  "natural-look",
  "soft-look",
  "evening-look",
  "occasion-look",
  "bridal-look",
  "pro-look",
  "hollywood-look",
  "korean-look",
  "french-look",
  "arabic-look",
  "gulf-look",
  "glowy-finish",
  "matte-finish",
  "oily-skin",
  "dry-skin",
  "combo-skin",
  "lipstick-tryon",
  "foundation-tryon",
  "concealer-tryon",
  "blush-tryon",
  "highlighter-tryon",
  "contour-tryon",
  "bronzer-tryon",
  "lipcolor-tryon",
  "foundation-guide",
  "lipstick-guide",
  "look-styling",
  "ready-looks",
];

export function generateStaticParams() {
  return GLAMOUR_CATEGORY_IDS.map((id) => ({
    id,
  }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;

  if (!GLAMOUR_CATEGORY_IDS.includes(id)) {
    notFound();
  }

  return <GlamourLooksCatalog initialCategory={id} />;
}