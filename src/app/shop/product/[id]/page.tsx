"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { Star, ShieldCheck, Truck, RotateCcw, ChevronRight, Minus, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCTS } from "@/lib/data";
import { formatCurrency, cn } from "@/lib/utils";
import { useCartStore } from "@/lib/store";

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product?.colorOptions[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"details" | "shipping" | "reviews">("details");

  const addItem = useCartStore((state) => state.addItem);

  if (!product) return notFound();

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      quantity,
      selectedColor,
    });
  };

  return (
    <div className="pb-24">
      {/* Breadcrumbs */}
      <div className="bg-brand-surface-alt py-4 border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-2 text-sm text-brand-text-muted">
            <Link href="/" className="hover:text-brand-primary">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/shop" className="hover:text-brand-primary">Shop</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href={`/shop/${product.category}`} className="hover:text-brand-primary capitalize">
              {product.category}
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-brand-text font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Images */}
          <div className="flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={cn(
                    "relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all",
                    selectedImage === i ? "border-brand-primary" : "border-transparent hover:border-gray-200"
                  )}
                >
                  <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
            
            {/* Main Image */}
            <div className="relative flex-1 aspect-square md:aspect-auto md:h-[600px] bg-brand-surface-alt rounded-2xl overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={product.images[selectedImage]}
                    alt={product.name}
                    fill
                    className="object-cover"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-semibold tracking-wider text-brand-text-muted uppercase">
                {product.brand}
              </span>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-brand-accent text-brand-accent" />
                <span className="text-sm font-medium">{product.rating}</span>
                <span className="text-sm text-brand-text-muted">({product.reviewCount} reviews)</span>
              </div>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-brand-primary-dark mb-4">
              {product.name}
            </h1>
            
            <div className="flex items-end gap-3 mb-6">
              <span className="text-2xl font-bold">{formatCurrency(product.price)}</span>
              {'originalPrice' in product && (
                <span className="text-lg text-brand-text-muted line-through mb-0.5">
                  {formatCurrency((product as any).originalPrice)}
                </span>
              )}
            </div>
            
            <p className="text-brand-text-muted text-lg leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Options */}
            <div className="space-y-6 mb-8">
              {/* Colors */}
              <div>
                <h3 className="text-sm font-semibold mb-3">
                  Color: <span className="text-brand-text-muted font-normal capitalize">{selectedColor}</span>
                </h3>
                <div className="flex flex-wrap gap-3">
                  {product.colorOptions.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        "px-4 py-2 rounded-full border text-sm font-medium transition-all",
                        selectedColor === color 
                          ? "border-brand-primary bg-brand-primary/5 text-brand-primary" 
                          : "border-gray-200 hover:border-brand-primary/50 text-brand-text"
                      )}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <h3 className="text-sm font-semibold mb-3">Quantity</h3>
                <div className="inline-flex items-center border border-gray-200 rounded-full p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-50 text-brand-text-muted transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-50 text-brand-text-muted transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Add to Cart Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-brand-primary text-white py-4 rounded-full font-semibold hover:bg-brand-primary-light transition-colors shadow-lg shadow-brand-primary/20 hover:scale-[1.02] active:scale-[0.98]"
              >
                Add to Cart
              </button>
              {product.category !== "contacts" && (
                <Link
                  href="/book"
                  className="flex-1 bg-white border-2 border-brand-primary text-brand-primary py-4 rounded-full font-semibold hover:bg-brand-primary/5 transition-colors text-center"
                >
                  Book Eye Exam
                </Link>
              )}
            </div>

            {/* Value Props */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-b border-gray-100 py-6 mb-8">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-10 h-10 rounded-full bg-brand-surface-alt flex items-center justify-center text-brand-primary">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">1 Year Warranty</h4>
                  <p className="text-xs text-brand-text-muted">On all frames</p>
                </div>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-10 h-10 rounded-full bg-brand-surface-alt flex items-center justify-center text-brand-primary">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">Free Shipping</h4>
                  <p className="text-xs text-brand-text-muted">Orders over KSh 10k</p>
                </div>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-10 h-10 rounded-full bg-brand-surface-alt flex items-center justify-center text-brand-primary">
                  <RotateCcw className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">30-Day Returns</h4>
                  <p className="text-xs text-brand-text-muted">Hassle-free process</p>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div>
              <div className="flex gap-8 border-b border-gray-100 mb-6">
                {[
                  { id: "details", label: "Details" },
                  { id: "shipping", label: "Shipping" },
                  { id: "reviews", label: "Reviews" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={cn(
                      "pb-4 text-sm font-semibold transition-colors relative",
                      activeTab === tab.id ? "text-brand-primary" : "text-brand-text-muted hover:text-brand-text"
                    )}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary"
                      />
                    )}
                  </button>
                ))}
              </div>
              
              <div className="text-brand-text-muted text-sm leading-relaxed">
                {activeTab === "details" && (
                  <ul className="space-y-2">
                    <li className="flex justify-between border-b border-gray-100 pb-2">
                      <span className="font-medium text-brand-text">Brand</span>
                      <span>{product.brand}</span>
                    </li>
                    <li className="flex justify-between border-b border-gray-100 pb-2">
                      <span className="font-medium text-brand-text">Shape</span>
                      <span>{product.frameShape}</span>
                    </li>
                    <li className="flex justify-between border-b border-gray-100 pb-2">
                      <span className="font-medium text-brand-text">Gender</span>
                      <span>{product.gender}</span>
                    </li>
                    {'packSize' in product && (
                      <li className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="font-medium text-brand-text">Pack Size</span>
                        <span>{(product as any).packSize}</span>
                      </li>
                    )}
                  </ul>
                )}
                {activeTab === "shipping" && (
                  <div className="space-y-4">
                    <p><strong>Nairobi Delivery:</strong> 1-2 business days via local courier. Free for orders over KSh 10,000, otherwise KSh 300.</p>
                    <p><strong>Rest of Kenya:</strong> 3-5 business days via Fargo Courier or G4S. Flat rate of KSh 500.</p>
                    <p>Prescription lenses require an additional 2-3 days for manufacturing before shipping.</p>
                  </div>
                )}
                {activeTab === "reviews" && (
                  <div className="text-center py-8">
                    <div className="flex justify-center gap-1 text-brand-accent mb-4">
                      {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-6 h-6 fill-current" />)}
                    </div>
                    <p className="font-bold text-xl text-brand-text mb-2">4.8 out of 5 stars</p>
                    <p>Based on {product.reviewCount} reviews.</p>
                    <button className="mt-4 border border-brand-primary text-brand-primary px-6 py-2 rounded-full hover:bg-brand-primary/5 transition-colors font-medium text-sm">
                      Write a Review
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
