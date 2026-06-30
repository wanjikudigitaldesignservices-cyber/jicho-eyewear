import Link from "next/link";
import { ShieldCheck, Truck, RefreshCw, CreditCard, ChevronRight, CheckCircle2 } from "lucide-react";
import { INSURANCE_PARTNERS } from "@/lib/data";

export const metadata = {
  title: "Policies & Insurance",
  description: "Information on accepted insurance, shipping, returns, and payment options.",
};

export default function PoliciesPage() {
  return (
    <div className="pb-24">
      {/* Header */}
      <div className="bg-brand-surface-alt py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-primary-dark mb-6">
            Insurance, Payments & Policies
          </h1>
          <p className="text-xl text-brand-text-muted max-w-2xl mx-auto">
            Everything you need to know about shopping and receiving care at Jicho.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mt-12 max-w-5xl">
        {/* Navigation / Quick Links */}
        <div className="flex flex-wrap gap-4 mb-16 justify-center">
          <a href="#insurance" className="px-6 py-2 rounded-full border border-gray-200 hover:border-brand-primary hover:text-brand-primary transition-colors font-medium text-sm">Insurance</a>
          <a href="#payments" className="px-6 py-2 rounded-full border border-gray-200 hover:border-brand-primary hover:text-brand-primary transition-colors font-medium text-sm">Payment Options</a>
          <a href="#shipping" className="px-6 py-2 rounded-full border border-gray-200 hover:border-brand-primary hover:text-brand-primary transition-colors font-medium text-sm">Shipping</a>
          <a href="#returns" className="px-6 py-2 rounded-full border border-gray-200 hover:border-brand-primary hover:text-brand-primary transition-colors font-medium text-sm">Returns & Warranty</a>
        </div>

        <div className="space-y-24">
          {/* Insurance */}
          <section id="insurance" className="scroll-mt-32">
            <div className="flex items-center gap-4 mb-8 pb-4 border-b border-gray-100">
              <ShieldCheck className="w-8 h-8 text-brand-primary" />
              <h2 className="text-3xl font-bold text-brand-primary-dark">Accepted Insurance</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-lg text-brand-text-muted mb-6">
                  We accept most major medical insurance plans for comprehensive eye exams and prescription eyewear. When booking an appointment, please have your insurance card ready.
                </p>
                <div className="bg-brand-primary/5 rounded-2xl p-6">
                  <h4 className="font-bold mb-4">How it works:</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-brand-primary shrink-0" />
                      <span>Present your smart card or insurance details at the clinic.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-brand-primary shrink-0" />
                      <span>We will verify your optical cover limit and pre-authorize the service.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-brand-primary shrink-0" />
                      <span>You only pay out-of-pocket if you exceed your limit or for non-covered items (e.g., designer sunglasses without prescription).</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {INSURANCE_PARTNERS.map((partner) => (
                  <div key={partner} className="bg-white border border-gray-200 rounded-xl p-4 flex items-center justify-center text-center font-bold text-brand-text hover:border-brand-primary transition-colors h-24">
                    {partner}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Payments */}
          <section id="payments" className="scroll-mt-32">
            <div className="flex items-center gap-4 mb-8 pb-4 border-b border-gray-100">
              <CreditCard className="w-8 h-8 text-brand-primary" />
              <h2 className="text-3xl font-bold text-brand-primary-dark">Payment Options</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-xl mb-3">Online Purchases</h3>
                <p className="text-brand-text-muted mb-4 text-sm">For online orders, we accept secure payments via Stripe.</p>
                <ul className="space-y-2 text-sm font-medium">
                  <li>• Visa</li>
                  <li>• Mastercard</li>
                  <li>• American Express</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-xl mb-3">In-Store</h3>
                <p className="text-brand-text-muted mb-4 text-sm">At any of our physical branches, you can pay using:</p>
                <ul className="space-y-2 text-sm font-medium">
                  <li>• M-Pesa (Till Number)</li>
                  <li>• Credit/Debit Cards</li>
                  <li>• Medical Insurance Cards</li>
                  <li>• Cash</li>
                </ul>
              </div>
              <div className="bg-brand-surface-alt p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-xl mb-3">Lipa Later (Financing)</h3>
                <p className="text-brand-text-muted mb-4 text-sm">Get your glasses now and pay in installments.</p>
                <p className="text-sm">Available in-store for purchases over KSh 10,000. Approval takes 10 minutes.</p>
              </div>
            </div>
          </section>

          {/* Shipping */}
          <section id="shipping" className="scroll-mt-32">
            <div className="flex items-center gap-4 mb-8 pb-4 border-b border-gray-100">
              <Truck className="w-8 h-8 text-brand-primary" />
              <h2 className="text-3xl font-bold text-brand-primary-dark">Shipping Policy</h2>
            </div>
            <div className="prose prose-lg max-w-none text-brand-text-muted">
              <p>We deliver nationwide across Kenya securely and efficiently.</p>
              <div className="grid sm:grid-cols-2 gap-8 my-8">
                <div className="bg-white p-6 rounded-xl border border-gray-200">
                  <h4 className="font-bold text-brand-text m-0 mb-2">Nairobi Delivery</h4>
                  <p className="m-0 text-sm">1-2 Business Days</p>
                  <p className="m-0 font-bold mt-2 text-brand-primary">KSh 300 (Free over KSh 10k)</p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-200">
                  <h4 className="font-bold text-brand-text m-0 mb-2">Rest of Kenya</h4>
                  <p className="m-0 text-sm">3-5 Business Days</p>
                  <p className="m-0 font-bold mt-2 text-brand-primary">KSh 500 Flat Rate</p>
                </div>
              </div>
              <h3>Prescription Orders</h3>
              <p>Please note that if your order includes custom prescription lenses, it requires an additional <strong>2-3 business days</strong> for manufacturing and quality assurance before it is shipped.</p>
            </div>
          </section>

          {/* Returns & Warranty */}
          <section id="returns" className="scroll-mt-32">
            <div className="flex items-center gap-4 mb-8 pb-4 border-b border-gray-100">
              <RefreshCw className="w-8 h-8 text-brand-primary" />
              <h2 className="text-3xl font-bold text-brand-primary-dark">Returns & Warranty</h2>
            </div>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">30-Day Satisfaction Guarantee</h3>
                <p className="text-brand-text-muted text-lg leading-relaxed">
                  We want you to love your new eyewear. If you are not completely satisfied with your non-prescription purchase (sunglasses or frames only), you can return it within 30 days of receipt in its original, unworn condition for a full refund or exchange.
                </p>
                <div className="mt-4 p-4 bg-amber-50 text-amber-900 rounded-xl border border-amber-200 text-sm">
                  <strong>Note on Prescription Lenses:</strong> Because prescription lenses are custom-made specifically for your eyes, they are non-refundable. However, if you experience visual discomfort or believe the prescription is incorrect, we will remeasure and remake the lenses at no cost within 30 days.
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">1-Year Frame Warranty</h3>
                <p className="text-brand-text-muted text-lg leading-relaxed mb-4">
                  All Jicho frames come with a 1-year warranty against manufacturing defects from the date of purchase.
                </p>
                <div className="grid sm:grid-cols-2 gap-8 text-sm">
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <h4 className="font-bold text-brand-success mb-2 flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Covered:</h4>
                    <ul className="space-y-1 text-brand-text-muted">
                      <li>• Broken hinges or soldering</li>
                      <li>• Delamination of frame materials</li>
                      <li>• Peeling of frame coating (non-accidental)</li>
                      <li>• Missing or loose manufacturer logos</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <h4 className="font-bold text-brand-error mb-2 flex items-center gap-2"><div className="w-4 h-4 rounded-full border-2 border-current flex items-center justify-center text-[10px]">X</div> Not Covered:</h4>
                    <ul className="space-y-1 text-brand-text-muted">
                      <li>• Scratches on lenses</li>
                      <li>• Accidental breakage (e.g., sat on glasses)</li>
                      <li>• Damage from heat or chemicals</li>
                      <li>• Lost or stolen eyewear</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
