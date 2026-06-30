import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { BRAND } from "@/lib/data";

export const metadata = {
  title: "About Us",
  description: "Learn about our mission to provide the best eye care and eyewear in Kenya.",
};

const MILESTONES = [
  { year: "2013", title: "The Beginning", desc: "Opened our first branch in Nairobi CBD with just two opticians and a small collection of frames." },
  { year: "2016", title: "Expansion", desc: "Launched our Westlands flagship store and introduced our own line of Jicho Originals eyewear." },
  { year: "2019", title: "Going Digital", desc: "Introduced advanced digital retinal imaging to our comprehensive eye exams." },
  { year: "2023", title: "Coast to Coast", desc: "Opened our Mombasa branch and launched our nationwide online store, making premium eye care accessible to all." }
];

export default function AboutPage() {
  return (
    <div className="pb-24">
      {/* Hero Section */}
      <section className="bg-brand-surface-alt py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-primary-dark mb-6">
              Our Story
            </h1>
            <p className="text-xl text-brand-text-muted leading-relaxed">
              We started {BRAND.name} with a simple belief: everyone deserves access to high-quality eye care and stylish eyewear without breaking the bank.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image 
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80" 
                alt="Eye examination"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-heading font-bold text-brand-primary-dark mb-6">
                Clinical Excellence Meets Modern Style
              </h2>
              <p className="text-brand-text-muted text-lg mb-6 leading-relaxed">
                For over a decade, we've been blending advanced optometry with the latest trends in eyewear fashion. We don't just sell glasses; we provide comprehensive vision solutions tailored to your lifestyle.
              </p>
              <ul className="space-y-4">
                {[
                  "Board-certified optometrists and ophthalmologists",
                  "State-of-the-art diagnostic equipment",
                  "Curated collection of global and local brands",
                  "Commitment to community eye health"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-brand-success shrink-0" />
                    <span className="text-brand-text font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-brand-primary-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-16 text-center">Our Journey</h2>
          
          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connecting line (desktop only) */}
            <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-white/20 z-0" />
            
            {MILESTONES.map((milestone, i) => (
              <div key={i} className="relative z-10">
                <div className="w-24 h-24 rounded-full bg-brand-accent flex items-center justify-center text-2xl font-bold font-heading shadow-xl mb-6 mx-auto md:mx-0">
                  {milestone.year}
                </div>
                <h3 className="text-xl font-bold mb-3 text-center md:text-left">{milestone.title}</h3>
                <p className="text-gray-300 text-center md:text-left">{milestone.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
