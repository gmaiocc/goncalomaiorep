import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { analysisPosts } from "@/data/content"
import { ArrowLeft } from "lucide-react"
import { ArticleBody } from "./article-body"

export function generateStaticParams() {
  return analysisPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = analysisPosts.find((p) => p.slug === slug)
  if (!post) return { title: "Not Found" }
  return {
    title: post.title,
    description: post.excerpt,
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = analysisPosts.find((p) => p.slug === slug)
  if (!post) notFound()

  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <Link
        href="/analysis"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft size={14} />
        Back to Analysis
      </Link>

      <article className="mt-8">
        <div className="flex items-center gap-3">
          <span className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
            {post.category}
          </span>
          <time className="text-xs text-muted-foreground">
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        </div>

        <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>

        <div className="relative mt-8 aspect-video overflow-hidden rounded-xl">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        <ArticleBody body={post.body} />
      </article>
    </div>
  )
}
