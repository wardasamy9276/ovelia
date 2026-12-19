import TechnologiesCatalog from "./TechnologiesCatalog";

export function generateStaticParams() {
  return [
    { id: "1" },
  ];
}

export default function Page() {
  return <TechnologiesCatalog />;
}