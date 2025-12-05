'use client'

import { FundamentStatus, statusConfig } from '@/lib/fundament-types'
import { cn } from '@/lib/utils'

interface StatusBadgeProps {
  status: FundamentStatus
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
}

export function StatusBadge({ status, size = 'md', showLabel = true }: StatusBadgeProps) {
  const config = statusConfig[status]
  
  const sizeClasses = {
    sm: 'h-2 w-2',
    md: 'h-3 w-3',
    lg: 'h-4 w-4'
  }
  
  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  }
  
  return (
    <div className="flex items-center gap-2">
      <div 
        className={cn(
          "rounded-full",
          sizeClasses[size],
          config.bgColor
        )}
        style={{ backgroundColor: config.color }}
      />
      {showLabel && (
        <span className={cn("font-medium", textSizeClasses[size])} style={{ color: config.color }}>
          {config.label}
        </span>
      )}
    </div>
  )
}

interface StatusSelectorProps {
  value: FundamentStatus
  onChange: (status: FundamentStatus) => void
  disabled?: boolean
}

export function StatusSelector({ value, onChange, disabled }: StatusSelectorProps) {
  const statuses: FundamentStatus[] = [1, 2, 3, 4, 5, 6]
  
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-700">Status</label>
      <div className="flex flex-wrap gap-2">
        {statuses.map(status => {
          const config = statusConfig[status]
          const isSelected = value === status
          
          return (
            <button
              key={status}
              onClick={() => !disabled && onChange(status)}
              disabled={disabled}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-lg border-2 transition-all",
                isSelected 
                  ? "border-current shadow-md" 
                  : "border-transparent bg-slate-50 hover:bg-slate-100",
                disabled && "opacity-50 cursor-not-allowed"
              )}
              style={{ 
                borderColor: isSelected ? config.color : undefined,
                backgroundColor: isSelected ? `${config.color}15` : undefined
              }}
            >
              <div 
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: config.color }}
              />
              <span 
                className="text-sm font-medium"
                style={{ color: isSelected ? config.color : '#64748b' }}
              >
                {config.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

interface StatusProgressProps {
  status: FundamentStatus
  showPercentage?: boolean
}

export function StatusProgress({ status, showPercentage = true }: StatusProgressProps) {
  const percentage = (status / 6) * 100
  const config = statusConfig[status]
  
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <StatusBadge status={status} size="sm" />
        {showPercentage && (
          <span className="text-xs text-slate-400">{Math.round(percentage)}%</span>
        )}
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div 
          className="h-full rounded-full transition-all duration-500"
          style={{ 
            width: `${percentage}%`,
            backgroundColor: config.color
          }}
        />
      </div>
    </div>
  )
}

interface StatusStepsProps {
  currentStatus: FundamentStatus
  compact?: boolean
}

export function StatusSteps({ currentStatus, compact }: StatusStepsProps) {
  const statuses: FundamentStatus[] = [1, 2, 3, 4, 5, 6]
  
  return (
    <div className="flex items-center gap-1">
      {statuses.map((status, index) => {
        const config = statusConfig[status]
        const isCompleted = currentStatus >= status
        const isCurrent = currentStatus === status
        
        return (
          <div key={status} className="flex items-center">
            <div
              className={cn(
                "rounded-full transition-all",
                compact ? "h-2 w-2" : "h-3 w-3",
                isCurrent && "ring-2 ring-offset-2",
                isCompleted ? "" : "bg-slate-200"
              )}
              style={{ 
                backgroundColor: isCompleted ? config.color : undefined,
                ringColor: isCurrent ? config.color : undefined
              }}
              title={config.label}
            />
            {index < statuses.length - 1 && (
              <div 
                className={cn(
                  "h-0.5 transition-all",
                  compact ? "w-2" : "w-4",
                  currentStatus > status ? "" : "bg-slate-200"
                )}
                style={{ 
                  backgroundColor: currentStatus > status ? statusConfig[status + 1 as FundamentStatus]?.color : undefined
                }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

