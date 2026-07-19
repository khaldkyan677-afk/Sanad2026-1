"use client"

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import type { YearlyBreakdown } from "@/lib/compound"
import { formatCurrency } from "@/lib/compound"

function compactCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value)
}

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ payload: YearlyBreakdown }>
  label?: number
}) {
  if (!active || !payload?.length) return null
  const point = payload[0].payload

  return (
    <div className="rounded-lg border border-border bg-card px-4 py-3 shadow-lg">
      <p className="mb-2 text-sm font-semibold text-card-foreground">
        {label === 0 ? "Start" : `Year ${label}`}
      </p>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
        <dt className="text-muted-foreground">Balance</dt>
        <dd className="text-right font-mono font-medium text-card-foreground">
          {formatCurrency(point.balance)}
        </dd>
        <dt className="text-muted-foreground">Contributed</dt>
        <dd className="text-right font-mono text-card-foreground">
          {formatCurrency(point.contributions)}
        </dd>
        <dt className="text-primary">Interest</dt>
        <dd className="text-right font-mono font-medium text-primary">
          {formatCurrency(point.interest)}
        </dd>
      </dl>
    </div>
  )
}

export function GrowthChart({ data }: { data: YearlyBreakdown[] }) {
  return (
    <div className="h-[320px] w-full" role="img" aria-label="Line chart showing investment growth over time">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
          <defs>
            <linearGradient id="fillBalance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.35} />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="fillContrib" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--muted-foreground)" stopOpacity={0.18} />
              <stop offset="100%" stopColor="var(--muted-foreground)" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="year"
            tickFormatter={(v) => (v === 0 ? "0" : `${v}y`)}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            tickLine={false}
            axisLine={{ stroke: "var(--border)" }}
          />
          <YAxis
            tickFormatter={compactCurrency}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            width={56}
          />
          <Tooltip content={<ChartTooltip />} />
          <Area
            type="monotone"
            dataKey="contributions"
            stackId="1"
            stroke="var(--muted-foreground)"
            strokeWidth={2}
            fill="url(#fillContrib)"
          />
          <Area
            type="monotone"
            dataKey="interest"
            stackId="1"
            stroke="var(--primary)"
            strokeWidth={2}
            fill="url(#fillBalance)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
