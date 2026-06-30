import ProductGrid from "@/components/shop/ProductGrid";

export const metadata = {
  title: "Shop All Eyewear",
  description: "Browse our entire collection of premium eyeglasses, sunglasses, and contact lenses.",
};

export default function ShopAllPage() {
  return (
    <ProductGrid 
      category="all" 
      title="All Products" 
      description="Explore our full range of premium eyewear, curated for style and crafted for clarity."
    />
  );
}
