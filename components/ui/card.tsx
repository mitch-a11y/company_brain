import * as React from "react"
import { cn } from "@/lib/utils"

type CardVariant = 'default' | 'interactive' | 'highlight' | 'glass' | 'gradient'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
  animate?: boolean
  hoverEffect?: 'lift' | 'glow' | 'scale' | 'none'
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', animate = false, hoverEffect = 'none', ...props }, ref) => {
    const variantClasses: Record<CardVariant, string> = {
      default: 'bg-white border border-stone-200',
      interactive: 'bg-white border border-stone-200 cursor-pointer',
      highlight: 'bg-gradient-to-br from-orange-50 to-amber-50 border border-[#F86A1B]/20',
      glass: 'bg-white/80 backdrop-blur-md border border-white/20',
      gradient: 'bg-gradient-to-br from-[#0D1B2A] to-[#1E3A5F] border-0 text-white',
    }
    
    const hoverClasses: Record<string, string> = {
      lift: 'hover:-translate-y-1 hover:shadow-lg',
      glow: 'hover:shadow-[0_0_30px_rgba(248,106,27,0.15)]',
      scale: 'hover:scale-[1.02]',
      none: '',
    }
    
    return (
  <div
    ref={ref}
    className={cn(
          "rounded-xl shadow-sm transition-all duration-300",
          variantClasses[variant],
          hoverClasses[hoverEffect],
          animate && "animate-fade-in",
      className
    )}
    {...props}
  />
    )
  }
)
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "font-semibold leading-tight tracking-tight",
      "font-['Plus_Jakarta_Sans',system-ui,sans-serif]",
      className
    )}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-stone-500", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

// Metric Card - for dashboard stats
interface MetricCardProps {
  icon: React.ReactNode
  label: string
  value: string | number
  change?: {
    value: number
    label: string
  }
  variant?: 'default' | 'primary' | 'success' | 'warning'
}

const MetricCard = React.forwardRef<HTMLDivElement, MetricCardProps>(
  ({ icon, label, value, change, variant = 'default' }, ref) => {
    const bgClasses = {
      default: 'bg-white',
      primary: 'bg-gradient-to-br from-[#F86A1B] to-[#FF9F5A] text-white',
      success: 'bg-gradient-to-br from-emerald-500 to-emerald-600 text-white',
      warning: 'bg-gradient-to-br from-amber-400 to-amber-500 text-white',
    }
    
    return (
      <Card 
        ref={ref}
        className={cn(
          bgClasses[variant],
          variant !== 'default' && 'shadow-lg'
        )}
        hoverEffect="lift"
        animate
      >
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={cn(
              "h-12 w-12 rounded-xl flex items-center justify-center",
              variant === 'default' ? 'bg-stone-100' : 'bg-white/20'
            )}>
              {icon}
            </div>
            {change && (
              <span className={cn(
                "text-sm font-medium px-2 py-1 rounded-full",
                change.value >= 0 
                  ? variant === 'default' ? 'bg-emerald-100 text-emerald-700' : 'bg-white/20 text-white'
                  : variant === 'default' ? 'bg-rose-100 text-rose-700' : 'bg-white/20 text-white'
              )}>
                {change.value >= 0 ? '+' : ''}{change.value}%
              </span>
            )}
          </div>
          <p className={cn(
            "text-3xl font-bold",
            variant === 'default' ? 'text-stone-900' : 'text-white'
          )}>
            {value}
          </p>
          <p className={cn(
            "text-sm mt-1",
            variant === 'default' ? 'text-stone-500' : 'text-white/80'
          )}>
            {label}
          </p>
        </CardContent>
      </Card>
    )
  }
)
MetricCard.displayName = "MetricCard"

export { 
  Card, 
  CardHeader, 
  CardFooter, 
  CardTitle, 
  CardDescription, 
  CardContent,
  MetricCard
}
