import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export const metadata = {
  title: "Patient Reviews",
  description: "See what our patients say about their experience at Jicho.",
};

export default function ReviewsPage() {
  return (
    <div className="pb-24">
      <div className="bg-brand-surface-alt py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-primary-dark mb-6">
            Patient Stories
          </h1>
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="flex text-brand-accent">
              {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-6 h-6 fill-current" />)}
            </div>
            <span className="font-bold text-xl ml-2">4.9/5</span>
          </div>
          <p className="text-xl text-brand-text-muted max-w-2xl mx-auto">
            Based on over 1,000 reviews from our wonderful patients across Kenya.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mt-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col">
              <Quote className="w-10 h-10 text-brand-primary/10 mb-6" />
              <div className="flex gap-1 text-brand-accent mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < testimonial.rating ? 'fill-current' : 'text-gray-300'}`} />
                ))}
              </div>
              <p className="text-lg italic text-brand-text-muted mb-8 flex-1 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-50">
                <div className="w-12 h-12 rounded-full overflow-hidden relative shrink-0">
                  <Image src={testimonial.image} alt={testimonial.name} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-primary-dark leading-tight">{testimonial.name}</h4>
                  <p className="text-sm text-brand-text-muted">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="bg-white border-2 border-brand-primary text-brand-primary px-8 py-3 rounded-full font-bold hover:bg-brand-primary/5 transition-colors">
            Load More Reviews
          </button>
        </div>
      </div>
    </div>
  );
}
