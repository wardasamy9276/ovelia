
import { notFound } from "next/navigation";
import SkincareCatalog from "./SkincareCatalog";
import { SKINCARE_CATEGORIES } from "../data/skincareData";

export const dynamicParams = false;

export function generateStaticParams() {
  return SKINCARE_CATEGORIES.map((category) => ({
    id: category.id,
  }));
}

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function SkincarePage({ params }: PageProps) {
  const { id } = await params;

  const categoryExists = SKINCARE_CATEGORIES.some(
    (category) => category.id === id
  );

  if (!categoryExists) {
    notFound();
  }

  return <SkincareCatalog initialCategory={id} />;
}
