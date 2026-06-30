import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Share2, Twitter, Facebook, Linkedin } from "lucide-react";
import { BLOG_POSTS } from "@/lib/data";

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) return notFound();

  const relatedPosts = BLOG_POSTS.filter((p) => p.category === post.category && p.id !== post.id).slice(0, 2);
  if (relatedPosts.length < 2) {
    relatedPosts.push(...BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 2 - relatedPosts.length));
  }

  // Simple markdown-to-html conversion for the demo
  const formatContent = (content: string) => {
    return content
      .split('\n\n')
      .map(paragraph => {
        if (paragraph.startsWith('## ')) {
          return `<h2 class="text-2xl font-bold mt-10 mb-4 text-brand-primary-dark">${paragraph.replace('## ', '')}</h2>`;
        }
        if (paragraph.startsWith('### ')) {
          return `<h3 class="text-xl font-bold mt-8 mb-3 text-brand-primary-dark">${paragraph.replace('### ', '')}</h3>`;
        }
        if (paragraph.startsWith('- ')) {
          const items = paragraph.split('\n').map(item => `<li>${item.replace('- ', '')}</li>`).join('');
          return `<ul class="list-disc pl-6 my-6 space-y-2 text-brand-text-muted leading-relaxed">${items}</ul>`;
        }
        return `<p class="mb-6 text-brand-text-muted leading-relaxed text-lg">${paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</p>`;
      })
      .join('');
  };

  return (
    <article className="pb-24">
      {/* Header */}
      <header className="pt-12 pb-8 md:pt-20 md:pb-12">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
          <Link href="/blog" className="inline-flex items-center gap-2 text-brand-primary font-medium hover:underline mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Journal
          </Link>
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="bg-brand-primary/10 text-brand-primary px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider">
              {post.category}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-brand-primary-dark mb-8 leading-tight">
            {post.title}
          </h1>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm text-brand-text-muted">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-200" />
              <div className="text-left">
                <p className="font-bold text-brand-text">{post.author}</p>
                <p>Optometrist at Jicho</p>
              </div>
            </div>
            <div className="hidden sm:block w-px h-8 bg-gray-200" />
            <div className="flex gap-4">
              <div className="text-left">
                <p className="font-medium text-brand-text">Published</p>
                <p>{new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric'})}</p>
              </div>
              <div className="text-left">
                <p className="font-medium text-brand-text">Reading Time</p>
                <p>{post.readTime}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      <div className="container mx-auto px-4 md:px-6 max-w-5xl mb-16">
        <div className="relative aspect-[16/9] md:aspect-[2/1] rounded-3xl overflow-hidden shadow-xl">
          <Image src={post.coverImage} alt={post.title} fill className="object-cover" priority />
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          
          {/* Share Sidebar (Sticky) */}
          <div className="hidden lg:block w-12 shrink-0">
            <div className="sticky top-32 flex flex-col gap-4">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-text-muted mb-2 origin-left rotate-90 w-24">Share</span>
              <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-brand-text hover:border-brand-primary hover:text-brand-primary transition-colors">
                <Twitter className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-brand-text hover:border-brand-primary hover:text-brand-primary transition-colors">
                <Facebook className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-brand-text hover:border-brand-primary hover:text-brand-primary transition-colors">
                <Linkedin className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-brand-text hover:border-brand-primary hover:text-brand-primary transition-colors">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Article Content */}
          <div className="flex-1 max-w-3xl lg:-ml-12">
            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: formatContent(post.content) }}
            />
            
            {/* Mobile Share */}
            <div className="lg:hidden flex items-center gap-4 mt-12 pt-8 border-t border-gray-100">
              <span className="font-bold">Share this article:</span>
              <button className="p-2 text-brand-text hover:text-brand-primary transition-colors"><Twitter className="w-5 h-5" /></button>
              <button className="p-2 text-brand-text hover:text-brand-primary transition-colors"><Facebook className="w-5 h-5" /></button>
              <button className="p-2 text-brand-text hover:text-brand-primary transition-colors"><Linkedin className="w-5 h-5" /></button>
            </div>
          </div>

        </div>
      </div>

      {/* Related Articles */}
      <div className="bg-brand-surface-alt py-20 mt-20">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl font-heading font-bold text-brand-primary-dark mb-10 text-center">Read Next</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {relatedPosts.map((relatedPost) => (
              <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all block">
                <div className="relative aspect-[16/9]">
                  <Image src={relatedPost.coverImage} alt={relatedPost.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="text-xs font-bold text-brand-accent uppercase tracking-wider mb-2">{relatedPost.category}</div>
                  <h3 className="text-xl font-bold group-hover:text-brand-primary transition-colors mb-2 line-clamp-2">{relatedPost.title}</h3>
                  <p className="text-brand-text-muted text-sm line-clamp-2">{relatedPost.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
