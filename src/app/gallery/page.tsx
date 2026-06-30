import Image from "next/image";
import Link from "next/link";
import { Camera } from "lucide-react";

export const metadata = {
  title: "Lookbook & Virtual Try-On",
  description: "Get inspired by our latest collections and see how they look on you.",
};

const LOOKBOOK_IMAGES = [
  "https://images.unsplash.com/photo-1589828135899-27083f21132a?w=800&q=80",
  "https://images.unsplash.com/photo-1555421689-491a97ff2040?w=800&q=80",
  "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80",
  "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=800&q=80",
  "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80",
  "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=800&q=80",
  "https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&q=80",
  "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&q=80",
];

export default function GalleryPage() {
  return (
    <div className="pb-24">
      <div className="bg-brand-surface-alt py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-primary-dark mb-6">
            Lookbook & Try-On
          </h1>
          <p className="text-xl text-brand-text-muted max-w-2xl mx-auto mb-8">
            Get inspired by our latest collections and see how our frames fit your personal style.
          </p>
          <div className="inline-block bg-white p-6 rounded-2xl shadow-sm border border-brand-primary/10 mb-8 max-w-md w-full">
            <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary mx-auto mb-4">
              <Camera className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-lg mb-2">Virtual Try-On</h3>
            <p className="text-sm text-brand-text-muted mb-4">
              Use your device camera to see how our frames look on your face in real-time.
            </p>
            <button className="w-full bg-brand-primary text-white py-3 rounded-full font-bold hover:bg-brand-primary-light transition-colors">
              Launch Try-On Experience
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mt-16">
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
          {LOOKBOOK_IMAGES.map((img, i) => (
            <div key={i} className="break-inside-avoid relative group rounded-2xl overflow-hidden cursor-pointer">
              <Image 
                src={img} 
                alt={`Lookbook image ${i + 1}`} 
                width={600}
                height={800}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                <Link href="/shop" className="bg-white text-brand-primary-dark px-6 py-2 rounded-full font-bold text-sm hover:scale-105 transition-transform">
                  Shop the Look
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
