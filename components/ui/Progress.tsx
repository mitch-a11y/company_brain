'use client'

import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'

interface ProgressBarProps {
  value: number
  max?: number
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'gradient' | 'striped' | 'success' | 'warning' | 'error'
  showLabel?: boolean
  animate?: boolean
  className?: string
}

export function ProgressBar({
  value,
  max = 100,
  size = 'md',
  variant = 'default',
  showLabel = false,
  animate = true,
  className,
}: ProgressBarProps) {
  const [displayValue, setDisplayValue] = useState(animate ? 0 : value)
  const percentage = Math.min(100, Math.max(0, (displayValue / max) * 100))
  
  useEffect(() => {
    if (animate) {
      const timer = setTimeout(() => setDisplayValue(value), 100)
      return () => clearTimeout(timer)
    }
    setDisplayValue(value)
  }, [value, animate])
  
  const sizeClasses = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  }
  
  const variantClasses = {
    default: 'bg-[#F86A1B]',
    gradient: 'bg-gradient-to-r from-[#F86A1B] to-[#FF9F5A]',
    striped: 'bg-[#F86A1B] bg-[length:1rem_1rem] bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)]',
    success: 'bg-gradient-to-r from-emerald-400 to-emerald-500',
    warning: 'bg-gradient-to-r from-amber-400 to-amber-500',
    error: 'bg-gradient-to-r from-rose-400 to-rose-500',
  }
  
  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="flex justify-between mb-1">
          <span className="text-sm font-medium text-stone-700">Progress</span>
          <span className="text-sm font-medium text-stone-700">{Math.round(percentage)}%</span>
        </div>
      )}
      <div className={cn(
        "w-full bg-stone-100 rounded-full overflow-hidden",
        sizeClasses[size]
      )}>
        <div 
          className={cn(
            "h-full rounded-full transition-all duration-700 ease-out",
            variantClasses[variant],
            variant === 'striped' && 'animate-[progress-stripes_1s_linear_infinite]'
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

// Circular Progress
interface CircularProgressProps {
  value: number
  max?: number
  size?: number
  strokeWidth?: number
  variant?: 'default' | 'gradient'
  showLabel?: boolean
  animate?: boolean
  className?: string
}

export function CircularProgress({
  value,
  max = 100,
  size = 64,
  strokeWidth = 6,
  variant = 'default',
  showLabel = true,
  animate = true,
  className,
}: CircularProgressProps) {
  const [displayValue, setDisplayValue] = useState(animate ? 0 : value)
  const percentage = Math.min(100, Math.max(0, (displayValue / max) * 100))
  
  useEffect(() => {
    if (animate) {
      const timer = setTimeout(() => setDisplayValue(value), 100)
      return () => clearTimeout(timer)
    }
    setDisplayValue(value)
  }, [value, animate])
  
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (percentage / 100) * circumference
  
  return (
    <div className={cn("relative inline-flex", className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-stone-100"
        />
        {/* Progress circle */}
        {variant === 'gradient' ? (
          <>
            <defs>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F86A1B" />
                <stop offset="100%" stopColor="#FF9F5A" />
              </linearGradient>
            </defs>
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="url(#progressGradient)"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-all duration-700 ease-out"
            />
          </>
        ) : (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="text-[#F86A1B] transition-all duration-700 ease-out"
          />
        )}
      </svg>
      {showLabel && (
        <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-stone-700">
          {Math.round(percentage)}%
        </span>
      )}
    </div>
  )
}

// Steps Progress
interface Step {
  id: string
  label: string
  description?: string
  status: 'completed' | 'current' | 'upcoming'
}

interface StepsProgressProps {
  steps: Step[]
  orientation?: 'horizontal' | 'vertical'
  className?: string
}

export function StepsProgress({ steps, orientation = 'horizontal', className }: StepsProgressProps) {
  const isHorizontal = orientation === 'horizontal'
  
  return (
    <div className={cn(
      "flex",
      isHorizontal ? "items-center" : "flex-col",
      className
    )}>
      {steps.map((step, index) => (
        <div key={step.id} className={cn(
          "flex items-center",
          isHorizontal ? "" : "w-full"
        )}>
          {/* Step indicator */}
          <div className={cn(
            "flex items-center justify-center rounded-full font-semibold text-sm transition-all duration-300",
            isHorizontal ? "h-10 w-10" : "h-8 w-8 shrink-0",
            step.status === 'completed' && "bg-[#F86A1B] text-white",
            step.status === 'current' && "bg-[#F86A1B] text-white ring-4 ring-orange-100",
            step.status === 'upcoming' && "bg-stone-100 text-stone-400"
          )}>
            {step.status === 'completed' ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              index + 1
            )}
          </div>
          
          {/* Step content */}
          <div className={cn(
            isHorizontal ? "ml-3 hidden md:block" : "ml-4 flex-1 min-w-0"
          )}>
            <p className={cn(
              "font-medium",
              step.status === 'upcoming' ? "text-stone-400" : "text-stone-900"
            )}>
              {step.label}
            </p>
            {step.description && (
              <p className="text-sm text-stone-500 truncate">{step.description}</p>
            )}
          </div>
          
          {/* Connector */}
          {index < steps.length - 1 && (
            <div className={cn(
              "transition-colors duration-300",
              isHorizontal 
                ? "h-0.5 w-12 mx-4" 
                : "w-0.5 h-8 ml-4 my-2",
              steps[index + 1].status !== 'upcoming' || step.status === 'current'
                ? "bg-[#F86A1B]" 
                : "bg-stone-200"
            )} />
          )}
        </div>
      ))}
    </div>
  )
}

