"use client"

import { PageTransition } from "@/components/animations"

export function ArticleBody({ body }: { body: string }) {
  const paragraphs = body.split("\n\n")

  return (
    <PageTransition>
      <div className="mt-8 space-y-6">
        {paragraphs.map((paragraph, i) => {
          if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
            return (
              <h2 key={i} className="mt-10 text-xl font-semibold text-foreground">
                {paragraph.replace(/\*\*/g, "")}
              </h2>
            )
          }
          // Handle paragraphs with bold text inline
          const parts = paragraph.split(/(\*\*[^*]+\*\*)/)
          return (
            <p key={i} className="leading-relaxed text-muted-foreground">
              {parts.map((part, j) => {
                if (part.startsWith("**") && part.endsWith("**")) {
                  return (
                    <strong key={j} className="font-semibold text-foreground">
                      {part.replace(/\*\*/g, "")}
                    </strong>
                  )
                }
                return <span key={j}>{part}</span>
              })}
            </p>
          )
        })}
      </div>
    </PageTransition>
  )
}
