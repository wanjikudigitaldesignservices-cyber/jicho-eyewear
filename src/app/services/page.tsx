import Link from "next/link";
import { Calendar, Eye, CircleDot, Wrench, Baby, FileText, Glasses } from "lucide-react";
import { SERVICES } from "@/lib/data";

export const metadata = {
  title: "Eye Care Services",
  description: "Comprehensive eye exams, contact lens fittings, and vision care services.",
};

const iconMap: Record<string, any> = {
  Eye,
  CircleDot,
  Wrench,
  Baby,
  FileText,
  Glasses
};

export default function ServicesPage() {
  return (
    <div className="pb-24">
      {/* Header */}
      <div className="bg-brand-surface-alt py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-primary-dark mb-6">
            Clinical Eye Care Services
          </h1>
          <p className="text-xl text-brand-text-muted max-w-2xl mx-auto">
            From routine check-ups to specialized contact lens fittings, our expert team uses the latest technology to ensure your vision is perfect.
          </p>
        </div>
      </div>

      {/* Services List */}
      <div className="container mx-auto px-4 md:px-6 mt-16">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon];
            
            return (
              <div 
                key={service.id} 
                id={service.id}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-shadow flex flex-col"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary shrink-0">
                    {Icon && <Icon className="w-8 h-8" />}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-brand-primary-dark">{service.title}</h2>
                    <p className="text-brand-accent font-semibold">{service.price}</p>
                  </div>
                </div>
                
                <p className="text-brand-text-muted text-lg leading-relaxed mb-8 flex-1">
                  {service.description}
                </p>
                
                <Link
                  href={`/book?service=${service.id}`}
                  className="inline-flex items-center justify-center gap-2 w-full bg-brand-primary text-white py-3 rounded-xl font-medium hover:bg-brand-primary-light transition-colors"
                >
                  <Calendar className="w-5 h-5" />
                  Book this Service
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
