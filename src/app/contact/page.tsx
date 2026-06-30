"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Send, CheckCircle2 } from "lucide-react";
import { BRAND, BRANCHES } from "@/lib/data";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Reset form after 3 seconds
      setTimeout(() => setIsSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="pb-24">
      <div className="bg-brand-surface-alt py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-primary-dark mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-brand-text-muted max-w-2xl mx-auto">
            Have a question about our products, your prescription, or need help with an order? We're here for you.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mt-16 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Contact Info & Branches */}
          <div>
            <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
            
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Email Us</h3>
                  <p className="text-brand-text-muted mb-1">We aim to reply within 24 hours.</p>
                  <a href={`mailto:${BRAND.email}`} className="text-brand-primary font-bold hover:underline">{BRAND.email}</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Call Us</h3>
                  <p className="text-brand-text-muted mb-1">Mon-Sat from 8am to 7pm.</p>
                  <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`} className="text-brand-primary font-bold hover:underline">{BRAND.phone}</a>
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-bold mb-6">Our Main Branches</h2>
            <div className="space-y-6">
              {BRANCHES.slice(0, 3).map(branch => (
                <div key={branch.id} className="border border-gray-100 rounded-xl p-6 bg-white shadow-sm">
                  <h4 className="font-bold text-lg mb-2">{branch.name}</h4>
                  <div className="flex items-start gap-3 mb-2">
                    <MapPin className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                    <span className="text-brand-text-muted text-sm">{branch.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-brand-accent shrink-0" />
                    <span className="text-brand-text-muted text-sm">{branch.phone}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
              <h2 className="text-3xl font-bold mb-2">Send a Message</h2>
              <p className="text-brand-text-muted mb-8">Fill out the form below and we'll get back to you shortly.</p>
              
              {isSuccess ? (
                <div className="bg-brand-success/10 border border-brand-success/20 rounded-2xl p-8 text-center animate-in fade-in zoom-in duration-300">
                  <div className="w-16 h-16 bg-brand-success rounded-full flex items-center justify-center text-white mx-auto mb-4 shadow-lg">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-brand-success mb-2">Message Sent!</h3>
                  <p className="text-brand-text-muted">Thank you for reaching out. We will get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">First Name</label>
                      <input required type="text" className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all bg-gray-50/50 focus:bg-white" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Last Name</label>
                      <input required type="text" className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all bg-gray-50/50 focus:bg-white" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <input required type="email" className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all bg-gray-50/50 focus:bg-white" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Subject</label>
                    <select required className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all bg-gray-50/50 focus:bg-white">
                      <option value="">Select a topic...</option>
                      <option value="order">Order Inquiry</option>
                      <option value="appointment">Appointment Questions</option>
                      <option value="prescription">Prescription Update</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <textarea required rows={5} className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all bg-gray-50/50 focus:bg-white resize-none"></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold hover:bg-brand-primary-light transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        Send Message <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
