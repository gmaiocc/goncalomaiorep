"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { PageTransition, FadeIn } from "@/components/animations"
import { ArrowLeft, Save, Eye, FileText, Plus, X } from "lucide-react"

export default function NewProjectPage() {
  const router = useRouter()
  const [preview, setPreview] = useState(false)
  const [tagInput, setTagInput] = useState("")
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    fullDescription: "",
    images: [""],
    tags: [] as string[],
    link: "",
  })

  const slug = formData.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")

  const addTag = () => {
    const tag = tagInput.trim()
    if (tag && !formData.tags.includes(tag)) {
      setFormData({ ...formData, tags: [...formData.tags, tag] })
      setTagInput("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((t) => t !== tagToRemove),
    })
  }

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addTag()
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const project = {
      slug,
      title: formData.title,
      description: formData.description,
      fullDescription: formData.fullDescription,
      images: formData.images.filter(Boolean).length > 0
        ? formData.images.filter(Boolean)
        : ["/images/project-1.jpg"],
      tags: formData.tags,
      link: formData.link || undefined,
    }

    // Store in localStorage as a draft
    const existing = JSON.parse(localStorage.getItem("draft-projects") || "[]")
    existing.push(project)
    localStorage.setItem("draft-projects", JSON.stringify(existing))

    router.push("/projects")
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-6 py-20">
        <FadeIn>
          <Link
            href="/projects"
            prefetch={false}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft size={14} />
            Back to Projects
          </Link>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground">
            New Project
          </h1>
          <p className="mt-2 text-muted-foreground">
            Add a new project to your portfolio. Fill in the details below.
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
            <div className="mt-8 rounded-xl border border-border bg-card p-6 md:p-8">
              <h2 className="text-2xl font-bold text-card-foreground">
                {formData.title || "Untitled Project"}
              </h2>
              {formData.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {formData.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <p className="mt-4 text-sm text-muted-foreground">
                {formData.description || "No short description provided."}
              </p>
              <div className="mt-6 space-y-4">
                {formData.fullDescription ? (
                  formData.fullDescription.split("\n\n").filter(Boolean).map((paragraph, i) => (
                    <p key={i} className="leading-relaxed text-muted-foreground">
                      {paragraph}
                    </p>
                  ))
                ) : (
                  <p className="text-muted-foreground">Start writing to see a preview...</p>
                )}
              </div>
              {formData.link && (
                <p className="mt-4 text-sm text-primary">
                  Link: {formData.link}
                </p>
              )}
            </div>
          </FadeIn>
        ) : (
          <FadeIn delay={0.1}>
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div>
                <label htmlFor="title" className="mb-1.5 block text-sm font-medium text-foreground">
                  Project Title
                </label>
                <input
                  id="title"
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full rounded-lg border border-input bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  placeholder="e.g. Portfolio Risk Framework"
                />
                {slug && (
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    Slug: <span className="font-mono text-primary">{slug}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-foreground">
                  Short Description
                </label>
                <textarea
                  id="description"
                  required
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full resize-none rounded-lg border border-input bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  placeholder="A brief one-liner about the project..."
                />
              </div>

              <div>
                <label htmlFor="fullDescription" className="mb-1.5 block text-sm font-medium text-foreground">
                  Full Description
                </label>
                <p className="mb-2 text-xs text-muted-foreground">
                  Separate paragraphs with blank lines for proper formatting.
                </p>
                <textarea
                  id="fullDescription"
                  required
                  rows={10}
                  value={formData.fullDescription}
                  onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                  className="w-full resize-y rounded-lg border border-input bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  placeholder={"Describe the project in detail...\n\nInclude technical implementation, features, and outcomes."}
                />
              </div>

              {/* Tags */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">
                  Tags / Technologies
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleTagKeyDown}
                    className="flex-1 rounded-lg border border-input bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    placeholder="Type a tag and press Enter..."
                  />
                  <button
                    type="button"
                    onClick={addTag}
                    className="flex items-center gap-1 rounded-lg border border-border px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <Plus size={14} />
                    Add
                  </button>
                </div>
                {formData.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {formData.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="text-muted-foreground transition-colors hover:text-destructive"
                          aria-label={`Remove ${tag} tag`}
                        >
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="image" className="mb-1.5 block text-sm font-medium text-foreground">
                    Image URL
                  </label>
                  <input
                    id="image"
                    type="text"
                    value={formData.images[0]}
                    onChange={(e) => setFormData({ ...formData, images: [e.target.value] })}
                    className="w-full rounded-lg border border-input bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    placeholder="/images/project-1.jpg"
                  />
                </div>
                <div>
                  <label htmlFor="link" className="mb-1.5 block text-sm font-medium text-foreground">
                    Project Link (optional)
                  </label>
                  <input
                    id="link"
                    type="url"
                    value={formData.link}
                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                    className="w-full rounded-lg border border-input bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    placeholder="https://github.com/..."
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90"
                >
                  <Save size={14} />
                  Save Project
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
