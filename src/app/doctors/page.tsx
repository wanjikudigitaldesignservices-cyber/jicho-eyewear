import Image from "next/image";
import Link from "next/link";
import { Calendar } from "lucide-react";
import { DOCTORS, BRANCHES } from "@/lib/data";

export const metadata = {
  title: "Our Doctors & Opticians",
  description: "Meet the expert team of optometrists and ophthalmologists at Jicho.",
};

export default function DoctorsPage() {
  return (
    <div className="pb-24">
      <div className="bg-brand-primary-dark text-white py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Meet Our Experts
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Our team of board-certified optometrists and ophthalmologists are dedicated to preserving and enhancing your vision.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mt-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DOCTORS.map((doctor) => {
            const branch = BRANCHES.find(b => b.id === doctor.branch);
            
            return (
              <div key={doctor.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="relative aspect-square w-full bg-brand-surface-alt">
                  <Image 
                    src={doctor.image} 
                    alt={doctor.name} 
                    fill 
                    className="object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="p-6">
                  <div className="text-sm font-bold text-brand-accent uppercase tracking-wider mb-2">
                    {doctor.specialty}
                  </div>
                  <h2 className="text-2xl font-bold text-brand-primary-dark mb-4">{doctor.name}</h2>
                  <p className="text-brand-text-muted mb-6 line-clamp-3">
                    {doctor.bio}
                  </p>
                  
                  <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                    <span className="text-sm font-medium text-brand-text-muted">
                      Based at: <span className="text-brand-text">{branch?.name}</span>
                    </span>
                    <Link
                      href={`/book?doctor=${doctor.id}&branch=${doctor.branch}`}
                      className="bg-brand-primary/10 text-brand-primary p-2 rounded-full hover:bg-brand-primary hover:text-white transition-colors"
                      title="Book an appointment"
                    >
                      <Calendar className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
