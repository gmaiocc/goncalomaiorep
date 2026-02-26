"use client"

import { strategies } from "@/data/content"
import { PageTransition, FadeIn, StaggerContainer, StaggerItem } from "@/components/animations"
import { StrategyComparisonTable } from "@/components/strategy-comparison-table"
import { EquityCurveChart } from "@/components/equity-curve-chart"
import { TrendingUp, Shield, BarChart3, Target, Activity, Hash } from "lucide-react"

const statConfig = [
  { key: "winRate" as const, label: "Win Rate", suffix: "%", icon: Target },
  { key: "riskReward" as const, label: "Risk/Reward", suffix: "", icon: TrendingUp },
  { key: "maxDrawdown" as const, label: "Max Drawdown", suffix: "%", icon: Activity },
  { key: "sharpeRatio" as const, label: "Sharpe Ratio", suffix: "", icon: BarChart3 },
  { key: "totalReturn" as const, label: "Total Return", suffix: "%", icon: Shield },
  { key: "totalTrades" as const, label: "Total Trades", suffix: "", icon: Hash },
]

export function StrategiesContent() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-6 py-20">
        <FadeIn>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            Strategies & Risk Management
          </h1>
          <p className="mt-2 text-muted-foreground">
            Systematic trading strategies with transparent performance metrics and risk frameworks.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mt-12">
            <h2 className="mb-4 text-lg font-semibold text-foreground">Strategy Comparison</h2>
            <StrategyComparisonTable strategies={strategies} />
          </div>
        </FadeIn>

        <StaggerContainer className="mt-16 space-y-16">
          {strategies.map((strategy, idx) => (
            <StaggerItem key={idx}>
              <section className="rounded-xl border border-border bg-card p-6 md:p-8">
                <div>
                  <h2 className="text-2xl font-bold text-card-foreground">{strategy.name}</h2>
                  <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
                    {strategy.description}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
                  {statConfig.map((stat) => {
                    const Icon = stat.icon
                    return (
                      <div
                        key={stat.key}
                        className="rounded-lg border border-border bg-background p-4"
                      >
                        <div className="flex items-center gap-2">
                          <Icon size={14} className="text-primary" />
                          <span className="text-xs text-muted-foreground">{stat.label}</span>
                        </div>
                        <p className="mt-2 text-2xl font-bold text-foreground">
                          {strategy.stats[stat.key]}
                          <span className="text-sm font-normal text-muted-foreground">
                            {stat.suffix}
                          </span>
                        </p>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-8">
                  <h3 className="mb-4 text-sm font-medium text-muted-foreground">Equity Curve</h3>
                  <EquityCurveChart data={strategy.equityCurve} />
                </div>

                <div className="mt-8 rounded-lg border border-border bg-background p-5">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Shield size={14} className="text-primary" />
                    Risk Management Rules
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    {strategy.riskManagement}
                  </p>
                </div>
              </section>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </PageTransition>
  )
}
