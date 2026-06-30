import ProductGrid from "@/components/shop/ProductGrid";

export const metadata = {
  title: "Shop Sunglasses",
  description: "Browse our collection of UV-protective, polarized sunglasses.",
};

export default function SunglassesPage() {
  return (
    <ProductGrid 
      category="sunglasses" 
      title="Sunglasses" 
      description="Protect your eyes in style. All our sunglasses offer 100% UV protection and polarization options."
    />
  );
}
