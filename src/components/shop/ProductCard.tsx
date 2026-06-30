"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/lib/store";
import { PRODUCTS } from "@/lib/data";

type Product = typeof PRODUCTS[number];

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="group flex flex-col h-full bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden">
      {/* Product Image Area */}
      <Link href={`/shop/product/${product.id}`} className="relative aspect-square bg-brand-surface-alt overflow-hidden block">
        {product.isNew && (
          <span className="absolute top-3 left-3 z-10 bg-brand-primary text-white text-xs font-bold px-2 py-1 rounded">
            NEW
          </span>
        )}
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Quick Add overlay on hover */}
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
          <button 
            onClick={(e) => {
              e.preventDefault();
              addItem({ productId: product.id, quantity: 1, selectedColor: product.colorOptions[0] });
            }}
            className="w-full bg-white text-brand-primary-dark font-semibold py-3 rounded-xl shadow-lg hover:bg-brand-primary hover:text-white transition-colors"
          >
            Quick Add
          </button>
        </div>
      </Link>
      
      {/* Product Info */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="text-xs text-brand-text-muted font-medium mb-1 uppercase tracking-wider">
          {product.brand}
        </div>
        <Link href={`/shop/product/${product.id}`} className="block mb-2">
          <h3 className="font-semibold text-lg hover:text-brand-primary transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mb-3">
          <Star className="w-4 h-4 fill-brand-accent text-brand-accent" />
          <span className="text-sm font-medium">{product.rating}</span>
          <span className="text-sm text-brand-text-muted">({product.reviewCount})</span>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-bold text-lg">{formatCurrency(product.price)}</span>
            {'originalPrice' in product && (
               <span className="text-xs text-brand-text-muted line-through">{formatCurrency((product as any).originalPrice)}</span>
            )}
          </div>
          <div className="flex gap-1">
            {product.colorOptions.slice(0,3).map((c, i) => (
              <div 
                key={i} 
                className="w-4 h-4 rounded-full border border-gray-200"
                style={{ 
                  backgroundColor: c.toLowerCase().includes('black') ? '#000' : 
                                 c.toLowerCase().includes('tortoise') ? '#6b4c3a' :
                                 c.toLowerCase().includes('gold') ? '#d4af37' : '#ddd'
                }}
                title={c}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
