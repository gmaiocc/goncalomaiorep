"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { analysisPosts } from "@/data/content"
import { PageTransition, FadeIn, StaggerContainer, StaggerItem } from "@/components/animations"
import { Search, ArrowRight, Plus } from "lucide-react"

const categories = ["All", "Risk", "Options", "Banking", "Macro"] as const

export default function AnalysisPage() {
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState<string>("All")

  const featured = analysisPosts.find((p) => p.featured) ?? analysisPosts[0]
  const filtered = analysisPosts.filter((post) => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-6 py-20">
        <FadeIn>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-foreground">Market Analysis</h1>
              <p className="mt-2 text-muted-foreground">
                Insights on risk management, options pricing, banking, and macro trends.
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Featured Post */}
        {featured && (
          <FadeIn delay={0.1}>
            <Link href={`/analysis/${featured.slug}`} prefetch={false} className="group mt-10 block">
              <article className="overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/30">
                <div className="grid gap-0 md:grid-cols-2">
                  <div className="relative aspect-video md:aspect-auto">
                    <Image
                      src={featured.coverImage}
                      alt={featured.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-primary-foreground">
                        Featured
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center p-6 md:p-8">
                    <div className="flex items-center gap-3">
                      <span className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                        {featured.category}
                      </span>
                      <time className="text-xs text-muted-foreground">
                        {new Date(featured.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </time>
                    </div>
                    <h2 className="mt-3 text-balance text-2xl font-semibold text-card-foreground transition-colors group-hover:text-primary">
                      {featured.title}
                    </h2>
                    <p className="mt-2 leading-relaxed text-muted-foreground">
                      {featured.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                      Read analysis
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          </FadeIn>
        )}

        {/* Filter Bar */}
        <FadeIn delay={0.2}>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-input bg-secondary py-2 pr-4 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none sm:w-64"
              />
            </div>
          </div>
        </FadeIn>

        {/* Post Grid */}
        <StaggerContainer className="mt-8 grid gap-6 md:grid-cols-2">
          {filtered.map((post) => (
            <StaggerItem key={post.slug}>
              <Link href={`/analysis/${post.slug}`} prefetch={false} className="group block">
                <article className="overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/30">
                  <div className="relative aspect-video">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-3">
                      <span className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                        {post.category}
                      </span>
                      <time className="text-xs text-muted-foreground">
                        {new Date(post.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </time>
                    </div>
                    <h3 className="mt-3 text-balance text-lg font-semibold text-card-foreground transition-colors group-hover:text-primary">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                  </div>
                </article>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {filtered.length === 0 && (
          <div className="mt-12 text-center">
            <p className="text-muted-foreground">No articles found matching your criteria.</p>
          </div>
        )}
      </div>
    </PageTransition>
  )
}
