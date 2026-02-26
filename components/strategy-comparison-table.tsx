"use client"

import type { Strategy } from "@/data/content"

export function StrategyComparisonTable({ strategies }: { strategies: Strategy[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-secondary">
            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Strategy</th>
            <th className="px-4 py-3 text-right font-medium text-muted-foreground">Win Rate</th>
            <th className="px-4 py-3 text-right font-medium text-muted-foreground">R:R</th>
            <th className="px-4 py-3 text-right font-medium text-muted-foreground">Max DD</th>
            <th className="px-4 py-3 text-right font-medium text-muted-foreground">Sharpe</th>
            <th className="px-4 py-3 text-right font-medium text-muted-foreground">Return</th>
            <th className="px-4 py-3 text-right font-medium text-muted-foreground">Trades</th>
          </tr>
        </thead>
        <tbody>
          {strategies.map((s, i) => (
            <tr
              key={i}
              className="border-b border-border last:border-b-0 transition-colors hover:bg-secondary/50"
            >
              <td className="px-4 py-3 font-medium text-foreground">{s.name}</td>
              <td className="px-4 py-3 text-right text-muted-foreground">{s.stats.winRate}%</td>
              <td className="px-4 py-3 text-right text-muted-foreground">{s.stats.riskReward}</td>
              <td className="px-4 py-3 text-right text-muted-foreground">{s.stats.maxDrawdown}%</td>
              <td className="px-4 py-3 text-right text-primary">{s.stats.sharpeRatio}</td>
              <td className="px-4 py-3 text-right font-medium text-primary">+{s.stats.totalReturn}%</td>
              <td className="px-4 py-3 text-right text-muted-foreground">{s.stats.totalTrades}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
