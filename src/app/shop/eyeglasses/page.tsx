import ProductGrid from "@/components/shop/ProductGrid";

export const metadata = {
  title: "Shop Eyeglasses",
  description: "Browse our collection of stylish and comfortable prescription eyeglasses.",
};

export default function EyeglassesPage() {
  return (
    <ProductGrid 
      category="eyeglasses" 
      title="Optical Eyeglasses" 
      description="Find your perfect frame. Our optical collection combines timeless design with lightweight comfort."
    />
  );
}
