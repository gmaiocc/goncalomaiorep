"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { PageTransition, FadeIn } from "@/components/animations"
import { ArrowLeft, Save, Eye, FileText } from "lucide-react"

const categories = ["Risk", "Options", "Banking", "Macro"] as const

export default function NewAnalysisPage() {
  const router = useRouter()
  const [preview, setPreview] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    category: "Risk" as (typeof categories)[number],
    excerpt: "",
    body: "",
    coverImage: "",
    featured: false,
  })

  const slug = formData.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const analysis = {
      slug,
      title: formData.title,
      date: new Date().toISOString().split("T")[0],
      category: formData.category,
      coverImage: formData.coverImage || "/images/analysis-1.jpg",
      excerpt: formData.excerpt,
      body: formData.body,
      featured: formData.featured,
    }

    // Store in localStorage as a draft for preview
    const existing = JSON.parse(localStorage.getItem("draft-analyses") || "[]")
    existing.push(analysis)
    localStorage.setItem("draft-analyses", JSON.stringify(existing))

    router.push("/analysis")
  }

  const bodyParagraphs = formData.body.split("\n\n").filter(Boolean)

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-6 py-20">
        <FadeIn>
          <Link
            href="/analysis"
            prefetch={false}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft size={14} />
            Back to Analysis
          </Link>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground">
            New Market Analysis
          </h1>
          <p className="mt-2 text-muted-foreground">
            Create a new market analysis article. Fill in the details below.
          </p>
        </FadeIn>

        {/* Toggle */}
        <FadeIn delay={0.05}>
          <div className="mt-8 flex items-center gap-2 rounded-lg bg-secondary p-1">
            <button
              onClick={() => setPreview(false)}
              className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                !preview
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <FileText size={14} />
              Editor
            </button>
            <button
              onClick={() => setPreview(true)}
              className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                preview
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Eye size={14} />
              Preview
            </button>
          </div>
        </FadeIn>

        {preview ? (
          <FadeIn>
            <article className="mt-8 rounded-xl border border-border bg-card p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                  {formData.category}
                </span>
                <time className="text-xs text-muted-foreground">
                  {new Date().toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              </div>
              <h2 className="mt-4 text-2xl font-bold text-card-foreground">
                {formData.title || "Untitled Analysis"}
              </h2>
              <p className="mt-2 text-muted-foreground italic">
                {formData.excerpt || "No excerpt provided."}
              </p>
              <div className="mt-8 space-y-6">
                {bodyParagraphs.length > 0 ? (
                  bodyParagraphs.map((paragraph, i) => {
                    if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
                      return (
                        <h3 key={i} className="mt-6 text-xl font-semibold text-card-foreground">
                          {paragraph.replace(/\*\*/g, "")}
                        </h3>
                      )
                    }
                    const parts = paragraph.split(/(\*\*[^*]+\*\*)/)
                    return (
                      <p key={i} className="leading-relaxed text-muted-foreground">
                        {parts.map((part, j) => {
                          if (part.startsWith("**") && part.endsWith("**")) {
                            return (
                              <strong key={j} className="font-semibold text-card-foreground">
                                {part.replace(/\*\*/g, "")}
                              </strong>
                            )
                          }
                          return <span key={j}>{part}</span>
                        })}
                      </p>
                    )
                  })
                ) : (
                  <p className="text-muted-foreground">Start writing to see a preview...</p>
                )}
              </div>
            </article>
          </FadeIn>
        ) : (
          <FadeIn delay={0.1}>
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div>
                <label htmlFor="title" className="mb-1.5 block text-sm font-medium text-foreground">
                  Title
                </label>
                <input
                  id="title"
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full rounded-lg border border-input bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  placeholder="e.g. EUR/USD Breakout Analysis"
                />
                {slug && (
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    Slug: <span className="font-mono text-primary">{slug}</span>
                  </p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-foreground">
                    Category
                  </label>
                  <select
                    id="category"
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value as (typeof categories)[number] })
                    }
                    className="w-full rounded-lg border border-input bg-secondary px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="coverImage" className="mb-1.5 block text-sm font-medium text-foreground">
                    Cover Image URL
                  </label>
                  <input
                    id="coverImage"
                    type="text"
                    value={formData.coverImage}
                    onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                    className="w-full rounded-lg border border-input bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    placeholder="/images/analysis-1.jpg"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="excerpt" className="mb-1.5 block text-sm font-medium text-foreground">
                  Excerpt
                </label>
                <textarea
                  id="excerpt"
                  required
                  rows={2}
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  className="w-full resize-none rounded-lg border border-input bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  placeholder="A brief summary of the analysis..."
                />
              </div>

              <div>
                <label htmlFor="body" className="mb-1.5 block text-sm font-medium text-foreground">
                  Body
                </label>
                <p className="mb-2 text-xs text-muted-foreground">
                  Use **double asterisks** for bold text. Separate paragraphs with blank lines. Headings on their own line wrapped in **bold**.
                </p>
                <textarea
                  id="body"
                  required
                  rows={16}
                  value={formData.body}
                  onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                  className="w-full resize-y rounded-lg border border-input bg-secondary px-4 py-2.5 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  placeholder={"**Introduction**\n\nWrite your analysis here...\n\n**Technical Setup**\n\nDescribe the technical details..."}
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  id="featured"
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="h-4 w-4 rounded border-input bg-secondary text-primary accent-primary focus:ring-primary"
                />
                <label htmlFor="featured" className="text-sm text-foreground">
                  Mark as featured article
                </label>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90"
                >
                  <Save size={14} />
                  Save Analysis
                </button>
                <button
                  type="button"
                  onClick={() => setPreview(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium text-foreground transition-all hover:border-primary/50 hover:text-primary"
                >
                  <Eye size={14} />
                  Preview
                </button>
              </div>
            </form>
          </FadeIn>
        )}
      </div>
    </PageTransition>
  )
}
