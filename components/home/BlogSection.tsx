"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/common/SectionHeading";
import { homeBlogPosts } from "@/data/home";

export function BlogSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const togglePost = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="blog" className="py-20 bg-white border-b border-slate-200/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Engineering Insights"
          title="Latest From Our Software Blog"
          subtitle="Practical articles from our engineering team on custom enterprise software, web portals, and mobile application development."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {homeBlogPosts.map((post, idx) => {
            const isExpanded = expandedId === post.id;
            return (
              <article
                key={post.id}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
                className="flex flex-col justify-between group"
              >
                <div>
                  <div className="overflow-hidden rounded-xl bg-slate-100 aspect-[16/10]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 font-medium">
                    <span className="font-bold uppercase tracking-wider text-blue-600">
                      {post.category}
                    </span>
                    <span>•</span>
                    <span>{post.publishedAt}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {post.excerpt}
                  </p>

                  {isExpanded && (
                    <p className="mt-3 pt-3 border-t border-slate-200 text-sm text-slate-700 leading-relaxed">
                      {post.fullText}
                    </p>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="text-xs">
                    <div className="font-bold text-slate-900">{post.authorName}</div>
                    <div className="text-[11px] text-slate-500">{post.authorRole}</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => togglePost(post.id)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer shrink-0"
                  >
                    {isExpanded ? "Show Less" : "Read More"}
                    <Icon name={isExpanded ? "chevron-down" : "arrow-right"} size={13} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 shadow-xs transition-all"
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
