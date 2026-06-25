"use client";

import { cn } from "@/lib/utils";

interface SliderProps {
  className?: string;
  value?: number[];
  defaultValue?: number[];
  onValueChange?: (value: number[]) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
}

function Slider({
  className,
  value,
  onValueChange,
  min = 0,
  max = 100,
  step,
  disabled,
}: SliderProps) {
  const val = Array.isArray(value) ? value[0] : min;
  const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;

  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={val}
      disabled={disabled}
      onChange={(e) => onValueChange?.([Number(e.target.value)])}
      className={cn(
        "w-full h-1.5 appearance-none rounded-full cursor-pointer disabled:opacity-50",
        "[&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-border",
        "[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:rounded-full",
        "[&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-ring [&::-webkit-slider-thumb]:bg-white",
        "[&::-webkit-slider-thumb]:mt-[-3px]",
        "[&::-webkit-slider-thumb]:ring-ring/50 [&::-webkit-slider-thumb]:transition-[color,box-shadow]",
        "[&::-webkit-slider-thumb]:hover:ring-3 [&::-webkit-slider-thumb]:focus-visible:ring-3 [&::-webkit-slider-thumb]:focus-visible:outline-hidden",
        "[&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-border",
        "[&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:rounded-full",
        "[&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-ring [&::-moz-range-thumb]:bg-white",
        "[&::-moz-range-thumb]:hover:ring-3 [&::-moz-range-thumb]:focus-visible:ring-3",
        className,
      )}
      style={{
        background: `linear-gradient(to right, var(--color-primary) ${pct}%, transparent ${pct}%)`,
      }}
    />
  );
}

export { Slider };
