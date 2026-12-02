import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { homeBlogPosts } from "@/data/home";

export const metadata: Metadata = {
  title: "Blog | Macreel Infosoft",
  description:
    "Engineering insights and articles from Macreel Infosoft on custom software development, enterprise systems, web portals, and mobile applications.",
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Full-Width Dark Banner Header */}
      <section className="w-full bg-primary-light/70 text-foreground py-12 sm:py-14 border-b border-primary-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Engineering Insights
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            Engineering Blog
          </h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed">
            Practical articles from our engineering team on custom enterprise software, web portals, and mobile application development.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <Breadcrumb items={[{ label: "Blog" }]} />

        {/* Clean Editorial Article List */}
        <section className="mt-6 divide-y divide-slate-200">
          {homeBlogPosts.map((post, idx) => (
            <article
              key={post.id}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
              className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start"
            >
              <div className="md:col-span-4 overflow-hidden rounded-xl bg-slate-100 aspect-[16/10]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-slate-500">
                  <span className="font-bold uppercase tracking-wider text-primary">
                    {post.category}
                  </span>
                  <span>•</span>
                  <span>{post.publishedAt}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                <h2 className="mt-2 text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                  {post.title}
                </h2>

                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {post.excerpt}
                </p>

                <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                  {post.fullText}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-xs">
                  <div className="text-slate-700">
                    <span className="font-bold text-slate-900">{post.authorName}</span>
                    <span className="text-slate-400 mx-1.5">•</span>
                    <span className="text-slate-500">{post.authorRole}</span>
                  </div>

                  <div className="flex flex-wrap gap-3 text-slate-500 font-medium">
                    {post.tags.map((tag) => (
                      <span key={tag}>#{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>

      <CTASection
        title="Ready to Build Your Enterprise Digital Solution?"
        subtitle="Connect directly with our senior software architects to review your technical specifications under NDA."
        buttonText="Request Project Proposal"
        buttonLink="/enquiry"
      />
    </main>
  );
}
