'use client'

interface StatusBadgeProps {
  status: 'success' | 'warning' | 'danger' | 'info' | 'neutral'
  label?: string
  size?: 'sm' | 'md' | 'lg'
  pulse?: boolean
}

export default function StatusBadge({ status, label, size = 'md', pulse = false }: StatusBadgeProps) {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm',
  }

  const statusClasses = {
    success: 'bg-accent-500/10 text-accent-400 border-accent-500/20',
    warning: 'bg-warning/10 text-warning border-warning/20',
    danger: 'bg-danger/10 text-danger border-danger/20',
    info: 'bg-info/10 text-info border-info/20',
    neutral: 'bg-dark-800 text-dark-400 border-dark-600',
  }

  const dotColors = {
    success: 'bg-accent-500',
    warning: 'bg-warning',
    danger: 'bg-danger',
    info: 'bg-info',
    neutral: 'bg-dark-500',
  }

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${sizeClasses[size]} ${statusClasses[status]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotColors[status]} ${pulse ? 'animate-pulse' : ''}`} />
      {label || status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}