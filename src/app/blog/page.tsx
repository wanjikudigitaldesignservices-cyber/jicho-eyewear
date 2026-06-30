import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/lib/data";

export const metadata = {
  title: "The Vision Journal",
  description: "Eye care tips, eyewear fashion advice, and news from Jicho.",
};

export default function BlogPage() {
  const featuredPost = BLOG_POSTS[0];
  const otherPosts = BLOG_POSTS.slice(1);

  return (
    <div className="pb-24">
      <div className="bg-brand-surface-alt py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-primary-dark mb-4">
            The Vision Journal
          </h1>
          <p className="text-xl text-brand-text-muted max-w-2xl mx-auto">
            Expert advice on eye health, frame styling, and looking after your lenses.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mt-16">
        
        {/* Featured Post */}
        {featuredPost && (
          <Link href={`/blog/${featuredPost.slug}`} className="group block mb-16">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="relative aspect-[4/3] md:aspect-[3/2] rounded-3xl overflow-hidden">
                <Image 
                  src={featuredPost.coverImage} 
                  alt={featuredPost.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  priority
                />
              </div>
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-brand-primary/10 text-brand-primary px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider">
                    {featuredPost.category}
                  </span>
                  <span className="text-brand-text-muted text-sm font-medium">
                    {featuredPost.readTime}
                  </span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-heading font-bold text-brand-primary-dark mb-4 group-hover:text-brand-primary transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="text-xl text-brand-text-muted leading-relaxed mb-6">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200" />
                  <div>
                    <p className="font-bold text-sm">{featuredPost.author}</p>
                    <p className="text-xs text-brand-text-muted">
                      {new Date(featuredPost.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        )}

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {otherPosts.map((post) => (
            <article key={post.id} className="group cursor-pointer">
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
                <p className="text-brand-text-muted line-clamp-2 mb-4">
                  {post.excerpt}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-primary">
                  Read Article <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
