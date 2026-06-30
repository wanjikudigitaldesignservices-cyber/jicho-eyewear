"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle, Phone, Mail } from "lucide-react";
import { FAQS } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function FAQPage() {
  const [openItem, setOpenItem] = useState<string | null>(`0-0`); // Open first item by default

  return (
    <div className="pb-24">
      <div className="bg-brand-surface-alt py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-primary-dark mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-brand-text-muted max-w-2xl mx-auto">
            Everything you need to know about our products, services, and policies.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mt-16 max-w-4xl">
        <div className="space-y-12">
          {FAQS.map((category, catIndex) => (
            <div key={category.category}>
              <h2 className="text-2xl font-bold text-brand-primary-dark mb-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                  <HelpCircle className="w-5 h-5" />
                </div>
                {category.category}
              </h2>
              
              <div className="space-y-4">
                {category.questions.map((faq, qIndex) => {
                  const id = `${catIndex}-${qIndex}`;
                  const isOpen = openItem === id;
                  
                  return (
                    <div 
                      key={qIndex} 
                      className={cn(
                        "border rounded-xl transition-all duration-300 overflow-hidden",
                        isOpen ? "border-brand-primary bg-white shadow-md" : "border-gray-200 bg-white hover:border-brand-primary/50"
                      )}
                    >
                      <button
                        onClick={() => setOpenItem(isOpen ? null : id)}
                        className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                      >
                        <span className={cn(
                          "font-bold text-lg pr-8 transition-colors",
                          isOpen ? "text-brand-primary-dark" : "text-brand-text"
                        )}>
                          {faq.q}
                        </span>
                        <ChevronDown 
                          className={cn(
                            "w-5 h-5 shrink-0 transition-transform duration-300", 
                            isOpen ? "rotate-180 text-brand-primary" : "text-gray-400"
                          )} 
                        />
                      </button>
                      <div 
                        className={cn(
                          "px-6 text-brand-text-muted leading-relaxed transition-all duration-300 ease-in-out origin-top",
                          isOpen ? "pb-6 opacity-100 h-auto" : "h-0 opacity-0 py-0"
                        )}
                      >
                        {faq.a}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Still Need Help CTA */}
        <div className="mt-20 bg-brand-primary-dark rounded-3xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Still have questions?</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Our customer support team is here to help you with any specific queries you might have.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="tel:+254700123456" className="inline-flex items-center justify-center gap-2 bg-white text-brand-primary-dark px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">
              <Phone className="w-5 h-5" /> Call Us
            </a>
            <a href="mailto:hello@jicho.co.ke" className="inline-flex items-center justify-center gap-2 bg-brand-primary border border-white/20 text-white px-8 py-3 rounded-full font-bold hover:bg-brand-primary-light transition-colors">
              <Mail className="w-5 h-5" /> Email Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
