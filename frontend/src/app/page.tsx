'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Battery, Truck, Leaf, Factory, GitBranch, Wrench,
  ShoppingCart, Cpu, BrainCircuit, TrendingUp, TrendingDown,
  AlertTriangle, CheckCircle, Activity, DollarSign, Zap,
  Shield, BarChart3, Globe, Clock, ArrowUpRight, ArrowDownRight
} from 'lucide-react'
import StatsCard from './components/ui/StatsCard'
import StatusBadge from './components/ui/StatusBadge'

const quickStats = [
  { title: 'Fleet Health', value: '94.2%', change: 2.1, changeLabel: 'vs last month', icon: <Truck className="w-5 h-5 text-blue-400" />, color: 'blue' },
  { title: 'Battery SOH', value: '92.8%', change: -1.3, changeLabel: 'avg degradation', icon: <Battery className="w-5 h-5 text-accent-400" />, color: 'accent' },
  { title: 'Carbon Saved', value: '12,847t', change: 8.4, changeLabel: 'CO₂e this quarter', icon: <Leaf className="w-5 h-5 text-emerald-400" />, color: 'emerald' },
  { title: 'Cost Savings', value: '$3.2M', change: 12.5, changeLabel: 'YTD efficiency gains', icon: <DollarSign className="w-5 h-5 text-amber-400" />, color: 'amber' },
]

const alerts = [
  { severity: 'critical', message: 'Battery B-2042 failure probability exceeds 85%', time: '2 min ago', asset: 'Fleet EV-042' },
  { severity: 'warning', message: 'Supply chain disruption detected - Li-ion shortage', time: '15 min ago', asset: 'Supplier CN-009' },
  { severity: 'info', message: 'Manufacturing KPI targets exceeded for Q3', time: '1 hour ago', asset: 'Plant SH-01' },
  { severity: 'warning', message: 'Maintenance backlog: 12 assets overdue', time: '2 hours ago', asset: 'Workshop' },
]

const kpiCards = [
  { label: 'Operating Efficiency', value: '96.8%', trend: 'up', subtitle: '+2.3% this quarter' },
  { label: 'Asset Utilization', value: '87.4%', trend: 'up', subtitle: '+5.1% vs target' },
  { label: 'Downtime Reduction', value: '23.5%', trend: 'down', subtitle: '-8.2% YoY' },
  { label: 'Supply Chain Risk', value: 'Low', trend: 'up', subtitle: 'Score: 18/100' },
]

const recentActivity = [
  { action: 'Fleet route optimized', detail: 'EV-042 → EV-048: 12% efficiency gain', time: '5m ago', type: 'success' },
  { action: 'Battery replacement scheduled', detail: 'B-2042: Replacement window: Sep 15-20', time: '23m ago', type: 'warning' },
  { action: 'Carbon report generated', detail: 'Monthly: 1,247 tCO₂e saved', time: '1h ago', type: 'success' },
  { action: 'Supplier risk assessment', detail: 'CN-009: Score updated to 72/100', time: '2h ago', type: 'info' },
  { action: 'Digital twin updated', detail: 'Simulation model synced with IoT data', time: '3h ago', type: 'info' },
]

const systemHealth = [
  { name: 'Battery AI', status: 'operational', uptime: '99.97%' },
  { name: 'Fleet Optimizer', status: 'operational', uptime: '99.95%' },
  { name: 'Carbon Tracker', status: 'operational', uptime: '99.99%' },
  { name: 'Supply Chain AI', status: 'degraded', uptime: '98.2%' },
  { name: 'Digital Twin', status: 'operational', uptime: '99.8%' },
]

const moduleLinks = [
  { name: 'Fleet Dashboard', href: '/fleet', icon: Truck, color: 'from-blue-500 to-blue-600', desc: 'EV fleet optimization & routing' },
  { name: 'Battery Dashboard', href: '/battery', icon: Battery, color: 'from-accent-500 to-accent-600', desc: 'Battery health & lifecycle' },
  { name: 'Carbon Dashboard', href: '/carbon', icon: Leaf, color: 'from-emerald-500 to-emerald-600', desc: 'Net zero & emissions tracking' },
  { name: 'Manufacturing', href: '/manufacturing', icon: Factory, color: 'from-amber-500 to-amber-600', desc: 'Production quality & KPIs' },
  { name: 'Supply Chain', href: '/supply-chain', icon: GitBranch, color: 'from-purple-500 to-purple-600', desc: 'Supplier risk & traceability' },
  { name: 'Maintenance', href: '/maintenance', icon: Wrench, color: 'from-rose-500 to-rose-600', desc: 'Predictive maintenance' },
  { name: 'Procurement', href: '/procurement', icon: ShoppingCart, color: 'from-cyan-500 to-cyan-600', desc: 'Strategic procurement' },
  { name: 'Digital Twin', href: '/digital-twin', icon: Cpu, color: 'from-violet-500 to-violet-600', desc: 'Real-time simulation' },
  { name: 'AI Agents', href: '/agents', icon: BrainCircuit, color: 'from-orange-500 to-orange-600', desc: 'Multi-agent orchestration' },
]

export default function ExecutiveDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="dashboard-header">Executive Dashboard</h1>
          <p className="text-dark-400 mt-1">Real-time EV fleet intelligence & operational overview</p>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status="success" label="All Systems Nominal" pulse />
          <span className="text-xs text-dark-500">Updated: Just now</span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <StatsCard {...stat} />
          </motion.div>
        ))}
      </div>

      {/* KPI Trends */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="metric-card"
          >
            <div className="flex items-center justify-between">
              <p className="metric-label">{kpi.label}</p>
              {kpi.trend === 'up' ? (
                <ArrowUpRight className="w-4 h-4 text-accent-500" />
              ) : (
                <ArrowDownRight className="w-4 h-4 text-danger" />
              )}
            </div>
            <p className="metric-value">{kpi.value}</p>
            <p className="text-xs text-dark-500">{kpi.subtitle}</p>
          </motion.div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Alerts & Notifications */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6 lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-dark-100 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" />
              Active Alerts & Insights
            </h2>
            <button className="btn-ghost text-sm">View All</button>
          </div>
          <div className="space-y-3">
            {alerts.map((alert, i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-dark-800/50 border border-glass-200">
                <div className={`mt-1 w-2 h-2 rounded-full ${
                  alert.severity === 'critical' ? 'bg-danger animate-pulse' :
                  alert.severity === 'warning' ? 'bg-warning' : 'bg-info'
                }`} />
                <div className="flex-1">
                  <p className="text-sm text-dark-100">{alert.message}</p>
                  <p className="text-xs text-dark-500 mt-1">{alert.asset} · {alert.time}</p>
                </div>
                <button className="text-xs text-primary-400 hover:text-primary-300 whitespace-nowrap">View Details</button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* System Health */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <h2 className="text-lg font-semibold text-dark-100 flex items-center gap-2 mb-6">
            <Activity className="w-5 h-5 text-primary-400" />
            System Health
          </h2>
          <div className="space-y-4">
            {systemHealth.map((system) => (
              <div key={system.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <StatusBadge
                    status={system.status === 'operational' ? 'success' : 'warning'}
                    size="sm"
                    pulse={system.status !== 'operational'}
                  />
                  <span className="text-sm text-dark-200">{system.name}</span>
                </div>
                <span className="text-xs text-dark-500">{system.uptime}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Module Quick Access */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-lg font-semibold text-dark-100 mb-4">Module Quick Access</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {moduleLinks.map((module, i) => {
            const Icon = module.icon
            return (
              <a
                key={module.name}
                href={module.href}
                className="glass-card-hover p-4 flex items-center gap-4 group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${module.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-dark-100 group-hover:text-primary-400 transition-colors">{module.name}</h3>
                  <p className="text-xs text-dark-500 mt-0.5">{module.desc}</p>
                </div>
              </a>
            )
          })}
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-dark-100 flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary-400" />
            Recent Activity
          </h2>
          <button className="btn-ghost text-sm">View All</button>
        </div>
        <div className="space-y-3">
          {recentActivity.map((activity, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-glass-100 transition-colors">
              <StatusBadge status={activity.type as any} size="sm" />
              <div className="flex-1">
                <p className="text-sm text-dark-100">{activity.action}</p>
                <p className="text-xs text-dark-500">{activity.detail}</p>
              </div>
              <span className="text-xs text-dark-500 whitespace-nowrap">{activity.time}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}