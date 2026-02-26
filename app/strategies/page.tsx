import type { Metadata } from "next"
import { Suspense } from "react"
import { StrategiesContent } from "@/components/strategies-content"

export const metadata: Metadata = {
  title: "Strategies & Risk Management",
  description:
    "Systematic trading strategies with transparent performance metrics and risk frameworks.",
}

export default function StrategiesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="h-8 w-80 animate-pulse rounded bg-secondary" />
          <div className="mt-2 h-5 w-96 animate-pulse rounded bg-secondary" />
          <div className="mt-12 h-40 animate-pulse rounded-xl bg-secondary" />
        </div>
      }
    >
      <StrategiesContent />
    </Suspense>
  )
}
