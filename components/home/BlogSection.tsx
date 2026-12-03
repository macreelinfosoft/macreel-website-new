"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/common/SectionHeading";
import { BlogModal } from "@/components/blog/BlogModal";
import { homeBlogPosts, BlogPost } from "@/data/home";

export function BlogSection() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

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
                <button
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className="block w-full overflow-hidden rounded-xl bg-slate-100 aspect-[16/10] cursor-pointer"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </button>

                <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 font-medium">
                  <span className="font-bold uppercase tracking-wider text-primary">
                    {post.category}
                  </span>
                  <span>•</span>
                  <span>{post.publishedAt}</span>
                </div>

                <h3 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-primary transition-colors leading-snug">
                  <button
                    type="button"
                    onClick={() => setSelectedPost(post)}
                    className="text-left cursor-pointer"
                  >
                    {post.title}
                  </button>
                </h3>

                <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-500">
                  Macreel Infosoft
                </span>

                <button
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-hover cursor-pointer shrink-0"
                >
                  Read Full Article
                  <Icon name="arrow-right" size={13} />
                </button>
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

      <BlogModal post={selectedPost} onClose={() => setSelectedPost(null)} />
    </section>
  );
}

export default BlogSection;
