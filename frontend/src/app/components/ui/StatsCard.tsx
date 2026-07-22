'use client'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface StatsCardProps {
  title: string
  value: string | number
  subtitle?: string
  change?: number
  changeLabel?: string
  icon?: React.ReactNode
  color?: string
  loading?: boolean
}

export default function StatsCard({ title, value, subtitle, change, changeLabel, icon, color = 'primary', loading = false }: StatsCardProps) {
  const getChangeIcon = () => {
    if (!change) return <Minus className="w-3 h-3" />
    return change > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />
  }

  const getColorClasses = () => {
    switch(color) {
      case 'primary': return 'from-primary-500/20 to-primary-600/10 border-primary-500/20'
      case 'accent': return 'from-accent-500/20 to-accent-600/10 border-accent-500/20'
      case 'blue': return 'from-blue-500/20 to-blue-600/10 border-blue-500/20'
      case 'amber': return 'from-amber-500/20 to-amber-600/10 border-amber-500/20'
      case 'purple': return 'from-purple-500/20 to-purple-600/10 border-purple-500/20'
      case 'rose': return 'from-rose-500/20 to-rose-600/10 border-rose-500/20'
      case 'cyan': return 'from-cyan-500/20 to-cyan-600/10 border-cyan-500/20'
      case 'emerald': return 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/20'
      default: return 'from-primary-500/20 to-primary-600/10 border-primary-500/20'
    }
  }

  if (loading) {
    return (
      <div className="metric-card animate-pulse">
        <div className="h-4 bg-dark-700 rounded w-24" />
        <div className="h-8 bg-dark-700 rounded w-32 mt-2" />
        <div className="h-3 bg-dark-700 rounded w-20 mt-2" />
      </div>
    )
  }

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={`metric-card bg-gradient-to-br ${getColorClasses()} border relative overflow-hidden group`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="flex items-start justify-between">
        <div>
          <p className="metric-label">{title}</p>
          <p className="metric-value mt-1">{value}</p>
          {subtitle && (
            <p className="text-xs text-dark-500 mt-1">{subtitle}</p>
          )}
        </div>
        {icon && (
          <div className="p-2 rounded-lg bg-dark-800/50">
            {icon}
          </div>
        )}
      </div>

      {(change !== undefined || changeLabel) && (
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-glass-200">
          {change !== undefined && (
            <span className={`flex items-center gap-1 text-xs font-medium ${
              change > 0 ? 'text-accent-500' : change < 0 ? 'text-red-400' : 'text-dark-400'
            }`}>
              {getChangeIcon()}
              {Math.abs(change).toFixed(1)}%
            </span>
          )}
          {changeLabel && (
            <span className="text-xs text-dark-500">{changeLabel}</span>
          )}
        </div>
      )}
    </motion.div>
  )
}