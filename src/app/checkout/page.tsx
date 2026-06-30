"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Lock, CheckCircle2 } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { PRODUCTS } from "@/lib/data";
import { formatCurrency, cn } from "@/lib/utils";

export default function CheckoutPage() {
  const { items, getCartTotal, clearCart } = useCartStore();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const subtotal = getCartTotal();
  const shipping = subtotal > 10000 ? 0 : 300;
  const total = subtotal + shipping;

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) setStep((s) => (s + 1) as 2 | 3);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate API call for payment
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <div className="w-20 h-20 bg-brand-success/10 rounded-full flex items-center justify-center text-brand-success mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4">
          Order Confirmed!
        </h1>
        <p className="text-brand-text-muted text-center max-w-md mb-8">
          Thank you for your purchase. We've sent a confirmation email with your order details and tracking information.
        </p>
        <Link
          href="/shop"
          className="bg-brand-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-brand-primary-light transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
        <Link href="/shop" className="text-brand-primary font-semibold hover:underline">
          Go back to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-24 bg-brand-surface-alt/30 min-h-screen">
      <div className="container mx-auto px-4 md:px-6 pt-12">
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Main Checkout Form */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Steps Indicator */}
            <div className="flex items-center justify-between mb-8">
              {[
                { num: 1, label: "Information" },
                { num: 2, label: "Shipping" },
                { num: 3, label: "Payment" },
              ].map((s, i) => (
                <div key={s.num} className="flex items-center">
                  <div className={cn(
                    "flex flex-col items-center gap-2",
                    step >= s.num ? "text-brand-primary" : "text-gray-400"
                  )}>
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm",
                      step >= s.num ? "bg-brand-primary text-white" : "bg-gray-200 text-gray-500"
                    )}>
                      {step > s.num ? <CheckCircle2 className="w-4 h-4" /> : s.num}
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider">{s.label}</span>
                  </div>
                  {i < 2 && (
                    <div className={cn(
                      "w-12 sm:w-24 h-0.5 mx-2 sm:mx-4 mt-[-20px]",
                      step > s.num ? "bg-brand-primary" : "bg-gray-200"
                    )} />
                  )}
                </div>
              ))}
            </div>

            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
              {step === 1 && (
                <form onSubmit={handleNext}>
                  <h2 className="text-xl font-bold mb-6">Contact Information</h2>
                  <div className="space-y-4 mb-8">
                    <div>
                      <label className="block text-sm font-medium mb-1">Email Address</label>
                      <input required type="email" className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all" />
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="news" className="rounded text-brand-primary focus:ring-brand-primary" />
                      <label htmlFor="news" className="text-sm text-brand-text-muted">Email me with news and offers</label>
                    </div>
                  </div>

                  <h2 className="text-xl font-bold mb-6">Shipping Address</h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">First Name</label>
                        <input required type="text" className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-primary" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Last Name</label>
                        <input required type="text" className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-primary" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Address</label>
                      <input required type="text" className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-primary" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Apartment, suite, etc. (optional)</label>
                      <input type="text" className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-primary" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">City</label>
                        <input required type="text" className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-primary" defaultValue="Nairobi" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Phone</label>
                        <input required type="tel" className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-primary" />
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 flex justify-end">
                    <button type="submit" className="bg-brand-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-brand-primary-light transition-colors">
                      Continue to Shipping
                    </button>
                  </div>
                </form>
              )}

              {step === 2 && (
                <form onSubmit={handleNext}>
                  <h2 className="text-xl font-bold mb-6">Shipping Method</h2>
                  <div className="space-y-4">
                    <label className="flex items-center justify-between border-2 border-brand-primary bg-brand-primary/5 p-4 rounded-xl cursor-pointer">
                      <div className="flex items-center gap-3">
                        <input type="radio" name="shipping" defaultChecked className="text-brand-primary focus:ring-brand-primary w-4 h-4" />
                        <div>
                          <p className="font-semibold">Standard Delivery</p>
                          <p className="text-sm text-brand-text-muted">1-2 business days in Nairobi</p>
                        </div>
                      </div>
                      <span className="font-bold">{shipping === 0 ? "Free" : formatCurrency(shipping)}</span>
                    </label>
                  </div>
                  <div className="mt-8 flex justify-between items-center">
                    <button type="button" onClick={() => setStep(1)} className="text-brand-primary font-semibold hover:underline">
                      Return to Information
                    </button>
                    <button type="submit" className="bg-brand-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-brand-primary-light transition-colors">
                      Continue to Payment
                    </button>
                  </div>
                </form>
              )}

              {step === 3 && (
                <form onSubmit={handlePlaceOrder}>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold">Payment</h2>
                    <span className="flex items-center gap-1 text-xs font-semibold text-brand-success bg-brand-success/10 px-2 py-1 rounded">
                      <Lock className="w-3 h-3" /> Secure
                    </span>
                  </div>
                  
                  <div className="border border-gray-200 rounded-xl overflow-hidden">
                    <div className="p-4 bg-gray-50 border-b border-gray-200 flex gap-3 items-center">
                      <input type="radio" name="payment" defaultChecked className="text-brand-primary w-4 h-4" />
                      <span className="font-semibold">Credit Card / M-Pesa (via Stripe)</span>
                    </div>
                    <div className="p-6 bg-white space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Card Number</label>
                        <input required type="text" placeholder="0000 0000 0000 0000" className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-primary font-mono" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-1">Expiration Date</label>
                          <input required type="text" placeholder="MM / YY" className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-primary font-mono" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Security Code</label>
                          <input required type="text" placeholder="CVC" className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-primary font-mono" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Name on Card</label>
                        <input required type="text" className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-primary" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex justify-between items-center">
                    <button type="button" onClick={() => setStep(2)} className="text-brand-primary font-semibold hover:underline">
                      Return to Shipping
                    </button>
                    <button 
                      type="submit" 
                      disabled={isProcessing}
                      className="bg-brand-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-brand-primary-light transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center min-w-[200px]"
                    >
                      {isProcessing ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        `Pay ${formatCurrency(total)}`
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-32">
              <h3 className="font-bold text-lg mb-4">Order Summary</h3>
              
              <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2">
                {items.map((item) => {
                  const product = PRODUCTS.find(p => p.id === item.productId);
                  if (!product) return null;
                  
                  return (
                    <div key={`${item.productId}-${item.selectedColor}`} className="flex gap-4 items-start">
                      <div className="relative w-16 h-16 bg-brand-surface-alt rounded-lg border border-gray-100 overflow-hidden shrink-0">
                        <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                        <span className="absolute -top-2 -right-2 w-5 h-5 bg-gray-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center z-10">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 text-sm">
                        <p className="font-semibold line-clamp-1">{product.name}</p>
                        <p className="text-brand-text-muted capitalize">{item.selectedColor}</p>
                        <p className="font-medium mt-1">{formatCurrency(product.price * item.quantity)}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
              
              <div className="border-t border-gray-100 pt-4 space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-brand-text-muted">Subtotal</span>
                  <span className="font-medium">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-brand-text-muted">Shipping</span>
                  <span className="font-medium">{shipping === 0 ? "Free" : formatCurrency(shipping)}</span>
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-xl">{formatCurrency(total)}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
