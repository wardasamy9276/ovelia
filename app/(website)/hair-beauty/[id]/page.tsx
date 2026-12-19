import HairBeautyCatalog from "./HairBeautyCatalog";

export function generateStaticParams() {
  return Array.from({ length: 21 }, (_, index) => ({
    id: String(index + 1),
  }));
}

export default function Page() {
  return <HairBeautyCatalog />;
}