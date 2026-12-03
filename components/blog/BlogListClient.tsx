"use client";

import React, { useState } from "react";
import { Icon } from "@/components/icons";
import { BlogModal } from "@/components/blog/BlogModal";
import { homeBlogPosts, BlogPost } from "@/data/home";

export function BlogListClient() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <>
      <section className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {homeBlogPosts.map((post, idx) => (
          <article
            key={post.id}
            data-aos="fade-up"
            data-aos-delay={(idx % 3) * 100}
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

              <h2 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-primary transition-colors leading-snug">
                <button
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className="text-left cursor-pointer"
                >
                  {post.title}
                </button>
              </h2>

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
      </section>

      <BlogModal post={selectedPost} onClose={() => setSelectedPost(null)} />
    </>
  );
}
