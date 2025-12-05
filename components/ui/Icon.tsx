'use client'

import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'

type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
type IconVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'muted'

interface IconProps {
  icon: LucideIcon
  size?: IconSize
  variant?: IconVariant
  className?: string
}

const sizeClasses: Record<IconSize, string> = {
  xs: 'h-3 w-3',
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
  xl: 'h-8 w-8',
  '2xl': 'h-10 w-10',
}

const variantClasses: Record<IconVariant, string> = {
  default: 'text-stone-600',
  primary: 'text-[#0D1B2A]',
  secondary: 'text-[#F86A1B]',
  success: 'text-emerald-500',
  warning: 'text-amber-500',
  error: 'text-rose-500',
  muted: 'text-stone-400',
}

export function Icon({ icon: IconComponent, size = 'md', variant = 'default', className }: IconProps) {
  return (
    <IconComponent 
      className={cn(
        sizeClasses[size],
        variantClasses[variant],
        'shrink-0',
        className
      )}
    />
  )
}

// Icon Box - Icon with background container
interface IconBoxProps extends IconProps {
  boxSize?: IconSize
  boxVariant?: 'light' | 'solid' | 'gradient' | 'outline'
}

const boxSizeClasses: Record<IconSize, string> = {
  xs: 'h-6 w-6',
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
  xl: 'h-14 w-14',
  '2xl': 'h-16 w-16',
}

export function IconBox({ 
  icon: IconComponent, 
  size = 'sm', 
  boxSize = 'md',
  variant = 'default',
  boxVariant = 'light',
  className 
}: IconBoxProps) {
  const getBoxClasses = () => {
    const base = 'flex items-center justify-center rounded-xl transition-all duration-200'
    
    switch (boxVariant) {
      case 'solid':
        return cn(base, {
          'bg-[#0D1B2A] text-white': variant === 'primary',
          'bg-[#F86A1B] text-white': variant === 'secondary',
          'bg-emerald-500 text-white': variant === 'success',
          'bg-amber-500 text-white': variant === 'warning',
          'bg-rose-500 text-white': variant === 'error',
          'bg-stone-500 text-white': variant === 'default',
          'bg-stone-300 text-stone-500': variant === 'muted',
        })
      case 'gradient':
        return cn(base, {
          'bg-gradient-to-br from-[#0D1B2A] to-[#1E3A5F] text-white': variant === 'primary',
          'bg-gradient-to-br from-[#F86A1B] to-[#FF9F5A] text-white shadow-lg shadow-orange-200': variant === 'secondary',
          'bg-gradient-to-br from-emerald-400 to-emerald-600 text-white': variant === 'success',
          'bg-gradient-to-br from-amber-400 to-amber-600 text-white': variant === 'warning',
          'bg-gradient-to-br from-rose-400 to-rose-600 text-white': variant === 'error',
          'bg-gradient-to-br from-stone-400 to-stone-600 text-white': variant === 'default',
        })
      case 'outline':
        return cn(base, 'border-2', {
          'border-[#0D1B2A] text-[#0D1B2A]': variant === 'primary',
          'border-[#F86A1B] text-[#F86A1B]': variant === 'secondary',
          'border-emerald-500 text-emerald-500': variant === 'success',
          'border-amber-500 text-amber-500': variant === 'warning',
          'border-rose-500 text-rose-500': variant === 'error',
          'border-stone-300 text-stone-500': variant === 'default',
        })
      default: // light
        return cn(base, {
          'bg-[#0D1B2A]/10 text-[#0D1B2A]': variant === 'primary',
          'bg-orange-100 text-[#F86A1B]': variant === 'secondary',
          'bg-emerald-100 text-emerald-600': variant === 'success',
          'bg-amber-100 text-amber-600': variant === 'warning',
          'bg-rose-100 text-rose-600': variant === 'error',
          'bg-stone-100 text-stone-600': variant === 'default',
          'bg-stone-100 text-stone-400': variant === 'muted',
        })
    }
  }
  
  return (
    <div className={cn(boxSizeClasses[boxSize], getBoxClasses(), className)}>
      <IconComponent className={cn(sizeClasses[size], 'shrink-0')} />
    </div>
  )
}

// Animated Icon - with hover/active states
interface AnimatedIconProps extends IconProps {
  animation?: 'bounce' | 'pulse' | 'spin' | 'float' | 'none'
  hoverAnimation?: 'scale' | 'rotate' | 'bounce' | 'none'
}

export function AnimatedIcon({ 
  icon: IconComponent, 
  size = 'md', 
  variant = 'default',
  animation = 'none',
  hoverAnimation = 'none',
  className 
}: AnimatedIconProps) {
  const animationClasses = {
    bounce: 'animate-bounce-subtle',
    pulse: 'animate-pulse-soft',
    spin: 'animate-spin-slow',
    float: 'animate-float',
    none: '',
  }
  
  const hoverClasses = {
    scale: 'transition-transform hover:scale-110',
    rotate: 'transition-transform hover:rotate-12',
    bounce: 'transition-transform hover:-translate-y-0.5',
    none: '',
  }
  
  return (
    <IconComponent 
      className={cn(
        sizeClasses[size],
        variantClasses[variant],
        animationClasses[animation],
        hoverClasses[hoverAnimation],
        'shrink-0',
        className
      )}
    />
  )
}

// Status Icon - with pulse indicator
interface StatusIconProps {
  status: 'online' | 'offline' | 'busy' | 'away'
  size?: 'sm' | 'md' | 'lg'
}

export function StatusIndicator({ status, size = 'md' }: StatusIconProps) {
  const sizeMap = {
    sm: 'h-2 w-2',
    md: 'h-3 w-3',
    lg: 'h-4 w-4',
  }
  
  const colorMap = {
    online: 'bg-emerald-500',
    offline: 'bg-stone-400',
    busy: 'bg-rose-500',
    away: 'bg-amber-500',
  }
  
  return (
    <span className="relative flex">
      <span className={cn(
        'rounded-full',
        sizeMap[size],
        colorMap[status]
      )} />
      {status === 'online' && (
        <span className={cn(
          'absolute inline-flex h-full w-full rounded-full opacity-75',
          colorMap[status],
          'animate-ping'
        )} />
      )}
    </span>
  )
}

// Emoji Icon - consistent emoji display
interface EmojiIconProps {
  emoji: string
  size?: IconSize
  className?: string
}

export function EmojiIcon({ emoji, size = 'md', className }: EmojiIconProps) {
  const emojiSizeClasses: Record<IconSize, string> = {
    xs: 'text-sm',
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-xl',
    xl: 'text-2xl',
    '2xl': 'text-3xl',
  }
  
  return (
    <span 
      className={cn(
        emojiSizeClasses[size],
        'leading-none select-none',
        className
      )}
      role="img"
    >
      {emoji}
    </span>
  )
}

// Icon with Badge
interface IconWithBadgeProps extends IconProps {
  badgeContent?: string | number
  badgeVariant?: 'primary' | 'secondary' | 'error'
}

export function IconWithBadge({ 
  icon, 
  size = 'md', 
  variant = 'default',
  badgeContent,
  badgeVariant = 'secondary',
  className 
}: IconWithBadgeProps) {
  const badgeColorClasses = {
    primary: 'bg-[#0D1B2A] text-white',
    secondary: 'bg-[#F86A1B] text-white',
    error: 'bg-rose-500 text-white',
  }
  
  return (
    <span className="relative inline-flex">
      <Icon icon={icon} size={size} variant={variant} className={className} />
      {badgeContent !== undefined && (
        <span className={cn(
          'absolute -top-1.5 -right-1.5 flex items-center justify-center',
          'min-w-[18px] h-[18px] px-1 rounded-full',
          'text-[10px] font-bold',
          badgeColorClasses[badgeVariant]
        )}>
          {badgeContent}
        </span>
      )}
    </span>
  )
}

