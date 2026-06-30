import ProductGrid from "@/components/shop/ProductGrid";

export const metadata = {
  title: "Shop Contact Lenses",
  description: "Browse our collection of daily and monthly contact lenses.",
};

export default function ContactsPage() {
  return (
    <ProductGrid 
      category="contacts" 
      title="Contact Lenses" 
      description="Comfortable, breathable lenses for every lifestyle. Dailies, monthlies, and colored options available."
    />
  );
}
