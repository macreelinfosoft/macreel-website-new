import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/common/SectionHeading";
import { homeBlogPosts } from "@/data/home";

export function BlogSection() {
  return (
    <section id="blog" className="py-20 bg-white border-b border-slate-200/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Insights & Updates"
          title="Latest From Our Blog"
          subtitle="Articles from Macreel Infosoft on website development, custom software, ERP solutions, and digital marketing."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {homeBlogPosts.slice(0, 3).map((post, idx) => (
            <article
              key={post.id}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
              className="flex flex-col justify-between group"
            >
              <div>
                <Link
                  href={`/blog#post-${post.id}`}
                  className="block w-full overflow-hidden rounded-xl bg-slate-100 aspect-[16/10]"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 font-medium">
                  <span className="font-bold uppercase tracking-wider text-primary">
                    {post.category}
                  </span>
                  <span>•</span>
                  <span>{post.publishedAt}</span>
                </div>

                <h3 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-primary transition-colors leading-snug">
                  <Link href={`/blog#post-${post.id}`}>{post.title}</Link>
                </h3>

                <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-500">
                  Macreel Infosoft
                </span>

                <Link
                  href={`/blog#post-${post.id}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-hover shrink-0"
                >
                  Read Full Article
                  <Icon name="arrow-right" size={13} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-xs sm:text-sm text-white bg-primary hover:bg-primary-hover transition-colors"
          >
            View All Blog Articles
            <Icon name="arrow-right" size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default BlogSection;
