import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowRight, BookOpen } from "lucide-react";
import { BLOG_POSTS } from "@/lib/constants";
import { NewsletterForm } from "@/components/shared/NewsletterForm";

export const metadata: Metadata = {
  title: "Ayurvedic Wellness Blog | Dhanvantari Hospital Mumbai",
  description:
    "Explore authentic Ayurvedic wisdom, seasonal health tips, dosha guides, and holistic lifestyle insights from the physicians at Dhanvantari Hospital.",
};

const categories = ["All", "Ayurvedic Wisdom", "Treatments", "Lifestyle", "Nutrition", "Research"];

const gradients = [
  "from-[#4A7043] to-[#2d4a2a]",
  "from-[#C17A3F] to-[#8C2F2F]",
  "from-[#6B8F6B] to-[#4A7043]",
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#F8F4ED]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1a2e1a] to-[#2d4a2a] pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <span className="section-label text-[#C17A3F] mb-3 block">Wellness Journal</span>
          <h1 className="font-serif text-4xl md:text-5xl text-white font-semibold mb-4">
            Ayurvedic <em className="italic text-[#a8e6a0]">Wisdom</em> & Insights
          </h1>
          <p className="text-white/70 text-base max-w-lg mx-auto">
            Practical guidance from our physicians on living in alignment with Ayurvedic principles
            for vibrant, lasting health.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Categories */}
        <div className="flex gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                cat === "All"
                  ? "bg-[#4A7043] text-white"
                  : "bg-white border border-[#E5D9C2] text-[#4a4a42] hover:border-[#4A7043]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post, i) => (
            <article key={post.id} className="card-ayur overflow-hidden group">
              {/* Image placeholder */}
              <div className={`h-44 bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center`}>
                <BookOpen className="w-12 h-12 text-white/30" />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-semibold text-[#C17A3F] uppercase tracking-wider">
                    {post.category}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-[#E5D9C2]" />
                  <span className="flex items-center gap-1 text-xs text-[#7a7a6e]">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>

                <h2 className="font-serif font-semibold text-[#2C2C2C] text-lg leading-snug mb-3 group-hover:text-[#4A7043] transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-[#4a4a42] leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-[#E5D9C2]">
                  <span className="text-xs text-[#7a7a6e]">{post.date}</span>
                  <Link
                    href={`/blog/${post.id}`}
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#4A7043] hover:gap-2.5 transition-all"
                  >
                    Read More
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-16 p-10 rounded-3xl bg-[#1a2e1a] text-center">
          <h3 className="font-serif text-2xl text-white font-semibold mb-3">
            Get Weekly Ayurvedic Wisdom
          </h3>
          <p className="text-white/60 text-sm mb-6 max-w-lg mx-auto">
            Seasonal health tips, recipes, and insights from our physicians — delivered every week.
          </p>
          <div className="max-w-md mx-auto">
            <NewsletterForm dark />
          </div>
        </div>
      </section>
    </div>
  );
}
