import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { homeBlogPosts } from "@/data/home";

export const metadata: Metadata = {
  title: "Blog | Macreel Infosoft",
  description:
    "Articles and insights from Macreel Infosoft on website development, custom software, ERP solutions, and digital marketing.",
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Banner Header */}
      <section className="w-full bg-soft-grid text-foreground py-12 sm:py-14 border-b border-primary-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Insights &amp; Updates
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            Our Blog
          </h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed">
            Articles from Macreel Infosoft on website development, custom software, ERP platforms, and digital marketing growth strategies.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <Breadcrumb items={[{ label: "Blog" }]} />

        {/* Editorial Article List */}
        <section className="mt-6 divide-y divide-slate-200">
          {homeBlogPosts.map((post, idx) => (
            <article
              key={post.id}
              id={`post-${post.id}`}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 100}
              className="py-12 space-y-6 scroll-mt-24"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
                <div className="md:col-span-5 overflow-hidden rounded-xl bg-slate-100 aspect-[16/10] border border-slate-200">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="md:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-slate-500">
                    <span className="font-bold uppercase tracking-wider text-primary">
                      {post.category}
                    </span>
                    <span>•</span>
                    <span>{post.publishedAt}</span>
                  </div>

                  <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
                    {post.title}
                  </h2>

                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Full Original Content */}
              <div
                className="pt-4 border-t border-slate-100 text-sm sm:text-base text-slate-700 leading-relaxed space-y-3 [&_h2]:text-lg [&_h2]:font-extrabold [&_h2]:text-slate-900 [&_h2]:pt-3 [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-slate-900 [&_h3]:pt-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_a]:text-primary [&_a]:font-semibold [&_a]:underline"
                dangerouslySetInnerHTML={{ __html: post.contentHtml }}
              />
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
