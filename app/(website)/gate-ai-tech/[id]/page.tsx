import { notFound } from "next/navigation";
import AiBeautyToolsCatalog from "./AiBeautyToolsCatalog";

export const dynamicParams = false;

const AI_BEAUTY_CATEGORY_IDS = [
  "all-ai-tools",
  "skin-hub",
  "ai-skin-analysis",
  "skin-tone-finder",
  "skin-type-analysis",
  "skin-simulation",
  "skin-assessment",
  "face-hub",
  "face-analysis",
  "face-shape-detection",
  "facial-features-analysis",
  "eye-shape-analysis",
  "lip-analysis",
  "eyebrow-analysis",
  "look-stylist",
  "ai-makeup-assistant",
  "color-analysis",
  "personal-color-finder",
  "skincare-assistant",
  "smart-beauty-assistant",
  "product-recommendation-ai",
  "lens-recommendation-ai",
  "makeup-recommendation-ai",
  "image-analysis",
  "ai-image-generator",
  "smart-assistant",
];

export function generateStaticParams() {
  return AI_BEAUTY_CATEGORY_IDS.map((id) => ({
    id,
  }));
}

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function AiBeautyPage({ params }: PageProps) {
  const { id } = await params;

  if (!AI_BEAUTY_CATEGORY_IDS.includes(id)) {
    notFound();
  }

  return <AiBeautyToolsCatalog initialCategory={id} />;
}