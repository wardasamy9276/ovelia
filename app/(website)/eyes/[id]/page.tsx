
import { notFound } from "next/navigation";

import EyesGuideCatalogClient from "./EyesGuideCatalogClient";

import {
  EYE_GUIDE_CATEGORIES,
} from "../data/eyesGuideData";

// منع إنشاء أرقام غير موجودة في دليل العيون
export const dynamicParams = false;

// توليد الصفحات الثلاثين من بيانات دليل العيون
export function generateStaticParams() {
  return EYE_GUIDE_CATEGORIES.map((category, index) => ({
    id: String(index + 1),
  }));
}

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EyesGuidePage({
  params,
}: PageProps) {
  const { id } = await params;

  const pageNumber = Number(id);

  // التأكد من أن رقم الصفحة صحيح
  if (
    !Number.isInteger(pageNumber) ||
    pageNumber < 1 ||
    pageNumber > EYE_GUIDE_CATEGORIES.length
  ) {
    notFound();
  }

  // ربط رقم الصفحة بالقسم المقابل له
  const category = EYE_GUIDE_CATEGORIES[pageNumber - 1];

  if (!category) {
    notFound();
  }

  return (
    <EyesGuideCatalogClient
      initialCategory={category.id}
    />
  );
}
