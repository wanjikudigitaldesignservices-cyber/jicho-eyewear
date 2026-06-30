"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowRight, Star, CheckCircle2, ChevronRight, Calendar } from "lucide-react";
import { BRAND, PRODUCTS, SERVICES, TESTIMONIALS, STATS, BLOG_POSTS } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/lib/store";

// Staggered text animation variants
const textContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const textItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

// Reusable Section Heading component
const SectionHeading = ({ subtitle, title, description, centered = false }: { subtitle: string, title: string, description?: string, centered?: boolean }) => (
  <div className={`max-w-2xl mb-12 ${centered ? "mx-auto text-center" : ""}`}>
    <span className="text-brand-accent font-semibold tracking-wider text-sm uppercase mb-3 block">
      {subtitle}
    </span>
    <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading mb-4 text-brand-primary-dark">
      {title}
    </h2>
    {description && (
      <p className="text-brand-text-muted text-lg">
        {description}
      </p>
    )}
  </div>
);

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const statsRef = useRef(null);
  const isStatsInView = useInView(statsRef, { once: true, margin: "-100px" });
  
  const addItem = useCartStore((state) => state.addItem);

  // Get top 4 bestsellers
  const bestsellers = PRODUCTS.filter(p => p.isBestseller).slice(0, 4);
  const recentPosts = BLOG_POSTS.slice(0, 3);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-10 pb-20 overflow-hidden bg-brand-background">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] right-[-5%] w-[60%] h-[60%] rounded-full bg-brand-primary/5 blur-3xl" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-accent/5 blur-3xl" />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              variants={textContainerVariants}
              initial="hidden"
              animate="visible"
              className="max-w-2xl"
            >
              <motion.div variants={textItemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-gray-100 mb-6">
                <span className="w-2 h-2 rounded-full bg-brand-success animate-pulse" />
                <span className="text-sm font-medium">Accepting New Patients in Nairobi</span>
              </motion.div>
              
              <motion.h1 
                variants={textItemVariants}
                className="text-5xl md:text-6xl lg:text-7xl font-heading leading-[1.1] text-brand-primary-dark mb-6"
              >
                {BRAND.tagline}
              </motion.h1>
              
              <motion.p 
                variants={textItemVariants}
                className="text-lg md:text-xl text-brand-text-muted mb-8 max-w-lg leading-relaxed"
              >
                {BRAND.description}
              </motion.p>
              
              <motion.div variants={textItemVariants} className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center bg-brand-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-brand-primary-light transition-all shadow-lg shadow-brand-primary/20 hover:shadow-xl hover:scale-[1.02]"
                >
                  Shop Collection
                </Link>
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center bg-white text-brand-primary border border-gray-200 px-8 py-4 rounded-full font-semibold hover:bg-gray-50 transition-all hover:scale-[1.02]"
                >
                  Book Eye Exam
                </Link>
              </motion.div>
              
              <motion.div variants={textItemVariants} className="mt-10 flex items-center gap-4">
                <div className="flex -space-x-3">
                  {TESTIMONIALS.slice(0, 4).map((t, i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden relative">
                      <Image src={t.image} alt={t.name} fill className="object-cover" />
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex items-center gap-1 text-brand-accent">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <span className="font-semibold text-brand-text">4.9/5</span>
                  <span className="text-brand-text-muted"> from 1,000+ reviews</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Images */}
            <div className="relative h-[600px] hidden lg:block">
              <motion.div 
                style={{ y: y1, opacity }}
                className="absolute top-10 right-10 w-[80%] h-[80%] rounded-[2rem] overflow-hidden shadow-2xl"
              >
                <Image
                  src="https://images.unsplash.com/photo-1589828135899-27083f21132a?w=1200&q=80"
                  alt="Woman wearing stylish glasses"
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
              <motion.div 
                style={{ y: y2 }}
                className="absolute bottom-10 left-0 w-[50%] h-[50%] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white"
              >
                <Image
                  src="https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=800&q=80"
                  alt="Close up of eyewear"
                  fill
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS COUNTER */}
      <section className="py-16 bg-brand-primary-dark text-white relative z-20">
        <div className="container mx-auto px-4 md:px-6">
          <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
            {STATS.map((stat, i) => (
              <div key={i} className={`text-center ${i % 2 === 0 ? "border-none md:border-solid" : ""}`}>
                <div className="text-4xl md:text-5xl font-heading font-bold text-brand-accent mb-2">
                  {isStatsInView ? (
                    <motion.span
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                    >
                      {stat.value}{stat.suffix}
                    </motion.span>
                  ) : "0"}
                </div>
                <p className="text-sm md:text-base text-gray-300 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED COLLECTIONS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <SectionHeading 
              subtitle="Curated Selection" 
              title="Trending Eyewear" 
              description="Discover our most loved frames, designed for comfort and crafted to last."
            />
            <Link 
              href="/shop" 
              className="inline-flex items-center gap-2 text-brand-primary font-semibold hover:text-brand-accent transition-colors"
            >
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestsellers.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group flex flex-col h-full bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Product Image Area */}
                <Link href={`/shop/product/${product.id}`} className="relative aspect-square bg-brand-surface-alt overflow-hidden block">
                  {product.isNew && (
                    <span className="absolute top-3 left-3 z-10 bg-brand-primary text-white text-xs font-bold px-2 py-1 rounded">
                      NEW
                    </span>
                  )}
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Quick Add overlay on hover */}
                  <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <button 
                      onClick={(e) => {
                        e.preventDefault();
                        addItem({ productId: product.id, quantity: 1, selectedColor: product.colorOptions[0] });
                      }}
                      className="w-full bg-white text-brand-primary-dark font-semibold py-3 rounded-xl shadow-lg hover:bg-brand-primary hover:text-white transition-colors"
                    >
                      Quick Add
                    </button>
                  </div>
                </Link>
                
                {/* Product Info */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs text-brand-text-muted font-medium mb-1 uppercase tracking-wider">
                    {product.brand}
                  </div>
                  <Link href={`/shop/product/${product.id}`} className="block mb-2">
                    <h3 className="font-semibold text-lg hover:text-brand-primary transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-1 mb-3">
                    <Star className="w-4 h-4 fill-brand-accent text-brand-accent" />
                    <span className="text-sm font-medium">{product.rating}</span>
                    <span className="text-sm text-brand-text-muted">({product.reviewCount})</span>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="font-bold text-lg">{formatCurrency(product.price)}</span>
                    <div className="flex gap-1">
                      {product.colorOptions.slice(0,3).map((c, i) => (
                        <div 
                          key={i} 
                          className="w-4 h-4 rounded-full border border-gray-200"
                          style={{ 
                            backgroundColor: c.toLowerCase().includes('black') ? '#000' : 
                                           c.toLowerCase().includes('tortoise') ? '#6b4c3a' :
                                           c.toLowerCase().includes('gold') ? '#d4af37' : '#ddd'
                          }}
                          title={c}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICES OVERVIEW */}
      <section className="py-24 bg-brand-surface-alt">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading 
            subtitle="Clinical Excellence" 
            title="Comprehensive Eye Care" 
            description="Our expert optometrists use state-of-the-art technology to ensure your eyes are healthy and your vision is perfect."
            centered
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.slice(0, 6).map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl hover:shadow-lg transition-shadow group"
              >
                <div className="w-14 h-14 rounded-xl bg-brand-primary/5 flex items-center justify-center text-brand-primary mb-6 group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                  {/* Dynamic icon mapping could go here, using a generic checkmark for now to keep it simple */}
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-brand-text-muted mb-6 line-clamp-3">
                  {service.description}
                </p>
                <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
                  <span className="font-semibold text-brand-primary">{service.price}</span>
                  <Link href={`/services#${service.id}`} className="text-sm font-medium hover:text-brand-accent transition-colors flex items-center gap-1">
                    Learn more <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2 bg-brand-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-brand-primary-light transition-all shadow-lg hover:scale-[1.02]"
            >
              <Calendar className="w-5 h-5" />
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS CAROUSEL */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading 
            subtitle="Patient Stories" 
            title="Clearer Vision, Better Lives" 
            centered
          />
          
          <div className="flex flex-wrap md:flex-nowrap gap-6 justify-center">
            {TESTIMONIALS.slice(0, 3).map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="bg-brand-surface-alt p-8 rounded-2xl max-w-md w-full shrink-0"
              >
                <div className="flex gap-1 text-brand-accent mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-lg italic text-brand-text-muted mb-8 line-clamp-4">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden relative">
                    <Image src={testimonial.image} alt={testimonial.name} fill className="object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-primary-dark">{testimonial.name}</h4>
                    <p className="text-sm text-brand-text-muted">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BLOG TEASER */}
      <section className="py-24 bg-brand-background border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <SectionHeading 
              subtitle="Eye Care Tips & News" 
              title="The Vision Journal" 
              description="Expert advice on eye health, frame styling, and looking after your lenses."
            />
            <Link 
              href="/blog" 
              className="inline-flex items-center gap-2 text-brand-primary font-semibold hover:text-brand-accent transition-colors mb-4 md:mb-12"
            >
              Read All Articles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {recentPosts.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <Link href={`/blog/${post.slug}`} className="block">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-brand-primary">
                      {post.category}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-brand-text-muted mb-3">
                    <span>{new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric'})}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300" />
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-brand-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-brand-text-muted line-clamp-2">
                    {post.excerpt}
                  </p>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
