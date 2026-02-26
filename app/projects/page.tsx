"use client"

import { useState } from "react"
import Image from "next/image"
import { projects, type Project } from "@/data/content"
import { PageTransition, FadeIn, StaggerContainer, StaggerItem } from "@/components/animations"
import { ExternalLink, X, ChevronLeft, ChevronRight, Plus } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

function ProjectModal({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  const [activeImage, setActiveImage] = useState(0)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="relative mx-4 max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-border bg-card"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 rounded-full bg-secondary p-2 text-secondary-foreground transition-colors hover:bg-muted"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className="relative aspect-video">
          <Image
            src={project.images[activeImage]}
            alt={`${project.title} screenshot ${activeImage + 1}`}
            fill
            className="rounded-t-xl object-cover"
          />
          {project.images.length > 1 && (
            <>
              <button
                onClick={() =>
                  setActiveImage((prev) => (prev - 1 + project.images.length) % project.images.length)
                }
                className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-background/80 p-2 text-foreground transition-colors hover:bg-background"
                aria-label="Previous image"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() =>
                  setActiveImage((prev) => (prev + 1) % project.images.length)
                }
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-background/80 p-2 text-foreground transition-colors hover:bg-background"
                aria-label="Next image"
              >
                <ChevronRight size={18} />
              </button>
            </>
          )}
        </div>

        <div className="p-6 md:p-8">
          <h2 className="text-2xl font-bold text-card-foreground">{project.title}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-6 space-y-4">
            {project.fullDescription.split("\n\n").map((paragraph, i) => (
              <p key={i} className="leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90"
            >
              View Project
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

function LightboxModal({
  src,
  alt,
  onClose,
}: {
  src: string
  alt: string
  onClose: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 rounded-full bg-secondary p-2 text-secondary-foreground transition-colors hover:bg-muted"
        aria-label="Close lightbox"
      >
        <X size={20} />
      </button>
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        className="relative mx-4 aspect-video w-full max-w-5xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Image src={src} alt={alt} fill className="rounded-lg object-contain" />
      </motion.div>
    </motion.div>
  )
}

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-6 py-20">
        <FadeIn>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-foreground">Projects</h1>
              <p className="mt-2 text-muted-foreground">
                Quantitative finance tools and risk analysis frameworks I{"'"}ve built.
              </p>
            </div>
          </div>
        </FadeIn>


        <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <StaggerItem key={project.slug}>
              <article className="group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/30">
                <button
                  onClick={() => setLightbox({ src: project.images[0], alt: project.title })}
                  className="relative block aspect-video w-full cursor-zoom-in"
                >
                  <Image
                    src={project.images[0]}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-card-foreground">{project.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-secondary px-2 py-0.5 text-xs text-secondary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="rounded bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-sm font-medium text-primary transition-colors hover:text-primary/80"
                    >
                      View Details
                    </button>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <ExternalLink size={13} />
                        Link
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {lightbox && (
          <LightboxModal src={lightbox.src} alt={lightbox.alt} onClose={() => setLightbox(null)} />
        )}
      </AnimatePresence>
    </PageTransition>
  )
}
