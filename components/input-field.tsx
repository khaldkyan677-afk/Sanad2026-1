"use client"

import { cn } from "@/lib/utils"

interface InputFieldProps {
  label: string
  value: number
  onChange: (value: number) => void
  min: number
  max: number
  step: number
  prefix?: string
  suffix?: string
  id: string
}

export function InputField({
  label,
  value,
  onChange,
  min,
  max,
  step,
  prefix,
  suffix,
  id,
}: InputFieldProps) {
  const clamp = (v: number) => Math.min(max, Math.max(min, v))
  const percent = ((value - min) / (max - min)) * 100

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {label}
        </label>
        <div className="relative flex items-center">
          {prefix && (
            <span className="pointer-events-none absolute left-2.5 text-sm text-muted-foreground">
              {prefix}
            </span>
          )}
          <input
            id={id}
            type="number"
            inputMode="decimal"
            value={Number.isNaN(value) ? "" : value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => onChange(clamp(Number.parseFloat(e.target.value)))}
            className={cn(
              "w-28 rounded-md border border-input bg-background py-1.5 text-right text-sm font-mono font-medium text-foreground",
              "focus:outline-none focus:ring-2 focus:ring-ring/40 focus:border-ring",
              prefix ? "pl-6 pr-2.5" : "px-2.5",
              suffix && "pr-7",
            )}
          />
          {suffix && (
            <span className="pointer-events-none absolute right-2.5 text-sm text-muted-foreground">
              {suffix}
            </span>
          )}
        </div>
      </div>
      <input
        type="range"
        aria-label={`${label} slider`}
        value={Number.isNaN(value) ? min : value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number.parseFloat(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full outline-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-primary"
        style={{
          background: `linear-gradient(to right, var(--primary) ${percent}%, var(--muted) ${percent}%)`,
        }}
      />
    </div>
  )
}
