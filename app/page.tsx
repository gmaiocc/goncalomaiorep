"use client"

import Link from "next/link"
import { siteConfig, education, experience, skills } from "@/data/content"
import { GridBackground } from "@/components/grid-background"
import { FadeIn } from "@/components/animations"
import { ArrowRight, GraduationCap, Briefcase, Code, Award, Globe } from "lucide-react"

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <GridBackground />
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <FadeIn>
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-primary">
              Welcome
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1 className="text-balance text-5xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              {siteConfig.name}
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="mt-4 text-xl font-light text-muted-foreground sm:text-2xl">
              {siteConfig.title}
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
              {siteConfig.bio}
            </p>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/analysis"
                prefetch={false}
                className="group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90"
              >
                View Analysis
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/projects"
                prefetch={false}
                className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium text-foreground transition-all hover:border-primary/50 hover:text-primary"
              >
                View Projects
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* About Section */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        {/* Education */}
        <FadeIn>
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap size={20} className="text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Education</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {education.map((edu, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-6">
                <h3 className="font-semibold text-card-foreground">{edu.institution}</h3>
                <p className="mt-1 text-sm text-primary">{edu.degree}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {edu.period} &middot; {edu.location}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Experience */}
        <FadeIn delay={0.1}>
          <div className="flex items-center gap-3 mb-8 mt-16">
            <Briefcase size={20} className="text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Experience & Activities</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {experience.map((exp, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-card-foreground">{exp.company}</h3>
                    <p className="mt-1 text-sm text-primary">{exp.role}</p>
                  </div>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  {exp.period} &middot; {exp.location}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Skills */}
        <FadeIn delay={0.2}>
          <div className="flex items-center gap-3 mb-8 mt-16">
            <Code size={20} className="text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Skills</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {/* Technical Skills */}
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="flex items-center gap-2 font-semibold text-card-foreground">
                <Code size={16} className="text-primary" />
                Technical
              </h3>
              <ul className="mt-4 space-y-3">
                {skills.technical.map((skill) => (
                  <li key={skill.name} className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{skill.name}</span>
                    <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${
                      skill.level === "Advanced"
                        ? "bg-primary/10 text-primary"
                        : "bg-secondary text-secondary-foreground"
                    }`}>
                      {skill.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Certifications */}
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="flex items-center gap-2 font-semibold text-card-foreground">
                <Award size={16} className="text-primary" />
                Certifications
              </h3>
              <ul className="mt-4 space-y-3">
                {skills.certifications.map((cert) => (
                  <li key={cert} className="text-sm text-muted-foreground">{cert}</li>
                ))}
              </ul>
            </div>

            {/* Languages */}
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="flex items-center gap-2 font-semibold text-card-foreground">
                <Globe size={16} className="text-primary" />
                Languages
              </h3>
              <ul className="mt-4 space-y-3">
                {skills.languages.map((lang) => (
                  <li key={lang.name} className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{lang.name}</span>
                    <span className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                      {lang.level}
                    </span>
                  </li>
                ))}
              </ul>
              <h3 className="flex items-center gap-2 font-semibold text-card-foreground mt-6">
                Soft Skills
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {skills.soft.map((s) => (
                  <span key={s} className="rounded-md bg-secondary px-2.5 py-1 text-xs text-secondary-foreground">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  )
}
