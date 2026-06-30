"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { PRODUCTS } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function CartPage() {
  const { items, removeItem, updateQuantity, getCartTotal } = useCartStore();

  const subtotal = getCartTotal();
  const shipping = subtotal > 10000 ? 0 : 300; // Free shipping over 10k, else 300
  const total = subtotal + shipping;

  return (
    <div className="pb-24">
      <div className="bg-brand-surface-alt py-12">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-brand-primary-dark">
            Your Cart
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mt-12">
        {items.length === 0 ? (
          <div className="text-center py-20 max-w-md mx-auto">
            <div className="w-24 h-24 bg-brand-surface-alt rounded-full flex items-center justify-center text-brand-text-muted mx-auto mb-6">
              <ShoppingBag className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
            <p className="text-brand-text-muted mb-8">
              Looks like you haven't added anything to your cart yet. Browse our collections to find your perfect pair.
            </p>
            <Link
              href="/shop"
              className="inline-flex bg-brand-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-brand-primary-light transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-8">
              <div className="hidden sm:grid grid-cols-12 gap-4 pb-4 border-b border-gray-100 text-sm font-semibold text-brand-text-muted uppercase tracking-wider">
                <div className="col-span-6">Product</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-3 text-right">Total</div>
              </div>

              {items.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId);
                if (!product) return null;

                return (
                  <div key={`${item.productId}-${item.selectedColor}`} className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center py-6 border-b border-gray-100">
                    <div className="col-span-1 sm:col-span-6 flex gap-6">
                      <div className="relative w-24 h-24 bg-brand-surface-alt rounded-xl overflow-hidden shrink-0">
                        <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                      </div>
                      <div className="flex flex-col justify-center">
                        <Link href={`/shop/product/${product.id}`} className="font-bold text-lg hover:text-brand-primary transition-colors line-clamp-1 mb-1">
                          {product.name}
                        </Link>
                        <p className="text-sm text-brand-text-muted capitalize mb-2">
                          Color: {item.selectedColor || product.colorOptions[0]}
                        </p>
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="text-sm text-brand-error hover:text-red-700 transition-colors flex items-center gap-1 w-fit"
                        >
                          <Trash2 className="w-4 h-4" /> Remove
                        </button>
                      </div>
                    </div>

                    <div className="col-span-1 sm:col-span-3 flex justify-between sm:justify-center items-center">
                      <span className="sm:hidden text-brand-text-muted text-sm font-medium">Quantity:</span>
                      <div className="flex items-center border border-gray-200 rounded-full overflow-hidden w-fit">
                        <button
                          onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1))}
                          className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition-colors text-brand-text-muted"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-12 text-center font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition-colors text-brand-text-muted"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="col-span-1 sm:col-span-3 flex justify-between sm:justify-end items-center">
                      <span className="sm:hidden text-brand-text-muted text-sm font-medium">Total:</span>
                      <span className="font-bold text-lg">
                        {formatCurrency(product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-brand-surface-alt rounded-2xl p-8 sticky top-32">
                <h2 className="text-xl font-bold mb-6 pb-4 border-b border-gray-200">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-brand-text-muted">
                    <span>Subtotal</span>
                    <span className="font-medium text-brand-text">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-brand-text-muted">
                    <span>Shipping</span>
                    <span className="font-medium text-brand-text">
                      {shipping === 0 ? "Free" : formatCurrency(shipping)}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-brand-text-muted">
                      Add {formatCurrency(10000 - subtotal)} more for free shipping!
                    </p>
                  )}
                </div>

                <div className="border-t border-gray-200 pt-4 mb-8 flex justify-between items-end">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-2xl text-brand-primary-dark">{formatCurrency(total)}</span>
                </div>

                <Link
                  href="/checkout"
                  className="flex items-center justify-center gap-2 w-full bg-brand-primary text-white py-4 rounded-full font-bold hover:bg-brand-primary-light transition-colors shadow-lg hover:shadow-xl hover:scale-[1.02]"
                >
                  Proceed to Checkout <ArrowRight className="w-5 h-5" />
                </Link>
                
                <div className="mt-6 text-center text-sm text-brand-text-muted">
                  <p>Secure checkout powered by Stripe</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
