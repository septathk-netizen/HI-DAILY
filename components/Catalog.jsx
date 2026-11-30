import SiteHeader from "./SiteHeader";
import HeroCard from "./HeroCard";
import ProductGrid from "./ProductGrid";
import SeoContent from "./SeoContent";

export default function Catalog() {
  return (
    <main className="screen">
      <SiteHeader />
      <HeroCard />
      <ProductGrid />
      <SeoContent />
    </main>
  );
}
