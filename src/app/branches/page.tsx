import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Clock, Calendar } from "lucide-react";
import { BRANCHES } from "@/lib/data";

export const metadata = {
  title: "Our Branches",
  description: "Find a Jicho branch near you. We have locations across Nairobi and Mombasa.",
};

export default function BranchesPage() {
  return (
    <div className="pb-24">
      <div className="bg-brand-surface-alt py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-primary-dark mb-6">
            Find a Branch Near You
          </h1>
          <p className="text-xl text-brand-text-muted max-w-2xl mx-auto">
            With premium locations across Kenya, expert eye care is never far away.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mt-16">
        {/* We would embed a real map here, using a placeholder image for this build */}
        <div className="w-full h-[400px] bg-gray-200 rounded-2xl mb-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-primary-dark/10 flex items-center justify-center backdrop-blur-sm z-10">
            <span className="bg-white px-6 py-3 rounded-full font-bold text-brand-primary-dark shadow-lg">
              Interactive Map Placeholder (e.g., Google Maps embed)
            </span>
          </div>
          {/* Faux map background */}
          <div className="absolute inset-0 opacity-50" style={{
            backgroundImage: `radial-gradient(#0E4F5C 1px, transparent 1px)`,
            backgroundSize: '20px 20px'
          }}></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {BRANCHES.map((branch) => (
            <div key={branch.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm flex flex-col sm:flex-row">
              <div className="relative w-full sm:w-2/5 aspect-[4/3] sm:aspect-auto sm:h-auto shrink-0">
                <Image 
                  src={branch.image} 
                  alt={branch.name} 
                  fill 
                  className="object-cover" 
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col">
                <h2 className="text-2xl font-bold text-brand-primary-dark mb-4">{branch.name}</h2>
                
                <ul className="space-y-4 mb-6 flex-1">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                    <span className="text-brand-text-muted">{branch.address}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                    <span className="text-brand-text-muted">{branch.hours}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-brand-accent shrink-0" />
                    <a href={`tel:${branch.phone.replace(/\s+/g, '')}`} className="text-brand-primary font-medium hover:underline">
                      {branch.phone}
                    </a>
                  </li>
                </ul>
                
                <Link
                  href={`/book?branch=${branch.id}`}
                  className="w-full inline-flex justify-center items-center gap-2 bg-brand-primary/10 text-brand-primary font-bold py-3 rounded-xl hover:bg-brand-primary hover:text-white transition-colors"
                >
                  <Calendar className="w-4 h-4" /> Book Here
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
