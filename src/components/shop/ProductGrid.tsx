"use client";

import { useState, useMemo } from "react";
import { Filter, SlidersHorizontal } from "lucide-react";
import ProductCard from "./ProductCard";
import { PRODUCTS } from "@/lib/data";

type Category = "all" | "eyeglasses" | "sunglasses" | "contacts";

interface ProductGridProps {
  category?: Category;
  title?: string;
  description?: string;
}

export default function ProductGrid({ category = "all", title, description }: ProductGridProps) {
  const [sort, setSort] = useState<string>("featured");

  const filteredProducts = useMemo(() => {
    let items = [...PRODUCTS];
    if (category !== "all") {
      items = items.filter((p) => p.category === category);
    }

    switch (sort) {
      case "price-asc":
        return items.sort((a, b) => a.price - b.price);
      case "price-desc":
        return items.sort((a, b) => b.price - a.price);
      case "rating":
        return items.sort((a, b) => b.rating - a.rating);
      case "newest":
        return items.sort((a, b) => (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1));
      default:
        return items;
    }
  }, [category, sort]);

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="bg-brand-surface-alt py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-primary-dark mb-4 capitalize">
            {title || (category === "all" ? "All Products" : category)}
          </h1>
          {description && (
            <p className="text-brand-text-muted text-lg max-w-2xl mx-auto">
              {description}
            </p>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mt-12">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 pb-4 border-b border-gray-100">
          <div className="flex items-center gap-2 text-brand-text-muted text-sm font-medium">
            <SlidersHorizontal className="w-4 h-4" />
            <span>Showing {filteredProducts.length} results</span>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-sm text-brand-text-muted font-medium">Sort by:</span>
            <select 
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-white border border-gray-200 text-sm rounded-lg px-4 py-2 outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
