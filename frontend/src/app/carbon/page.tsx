'use client'
import { motion } from 'framer-motion'
import { Leaf, Globe, TrendingDown, Factory, TreePine, Zap, Cloud, Recycle } from 'lucide-react'
import StatsCard from '../components/ui/StatsCard'
import StatusBadge from '../components/ui/StatusBadge'

const carbonStats = [
  { title: 'Total Emissions', value: '4,281 tCO₂e', change: -8.4, changeLabel: 'vs last quarter', icon: <Cloud className="w-5 h-5 text-emerald-400" />, color: 'emerald' },
  { title: 'Carbon Saved', value: '12,847 tCO₂e', change: 12.3, changeLabel: 'YTD reduction', icon: <Leaf className="w-5 h-5 text-accent-400" />, color: 'accent' },
  { title: 'Net Zero Progress', value: '67%', change: 5.2, changeLabel: 'towards 2030 target', icon: <Globe className="w-5 h-5 text-blue-400" />, color: 'blue' },
  { title: 'Carbon Credits', value: '8,420', change: 15.7, changeLabel: 'tCO₂e traded', icon: <Recycle className="w-5 h-5 text-purple-400" />, color: 'purple' },
]

const emissionsBySource = [
  { source: 'Fleet Operations', amount: 1842, percentage: 43, trend: 'down' },
  { source: 'Manufacturing', amount: 1124, percentage: 26, trend: 'down' },
  { source: 'Supply Chain', amount: 856, percentage: 20, trend: 'stable' },
  { source: 'Facilities', amount: 459, percentage: 11, trend: 'down' },
]

const reductionInitiatives = [
  { name: 'Fleet Electrification', status: 'on-track', progress: 78, impact: '-2,400 tCO₂e' },
  { name: 'Solar Installation', status: 'on-track', progress: 45, impact: '-850 tCO₂e' },
  { name: 'Supplier Decarbonization', status: 'at-risk', progress: 32, impact: '-1,200 tCO₂e' },
  { name: 'Energy Efficiency', status: 'completed', progress: 100, impact: '-560 tCO₂e' },
]

const regulatoryCompliance = [
  { regulation: 'EU Battery Regulation', status: 'compliant', deadline: '2027-02', progress: 85 },
  { regulation: 'CSRD Reporting', status: 'compliant', deadline: '2025-01', progress: 92 },
  { regulation: 'GHG Protocol Scope 3', status: 'in-progress', deadline: '2024-12', progress: 68 },
]

export default function CarbonDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="dashboard-header">Carbon & Net Zero Dashboard</h1>
          <p className="text-dark-400 mt-1">Emissions tracking, carbon reduction & sustainability intelligence</p>
        </div>
        <StatusBadge status="success" label="2030 Target: 67%" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {carbonStats.map((stat, i) => (
          <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <StatsCard {...stat} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-dark-100 mb-6">Emissions by Source</h2>
          <div className="space-y-4">
            {emissionsBySource.map((source) => (
              <div key={source.source}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-dark-400">{source.source}</span>
                  <span className="text-dark-100 font-medium">{source.amount.toLocaleString()} tCO₂e</span>
                </div>
                <div className="w-full h-2.5 bg-dark-700 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${
                    source.trend === 'down' ? 'bg-accent-500' : 'bg-warning'
                  }`} style={{ width: `${source.percentage}%` }} />
                </div>
                <div className="flex justify-between text-xs mt-0.5">
                  <span className="text-dark-500">{source.percentage}% of total</span>
                  <span className={source.trend === 'down' ? 'text-accent-400' : 'text-warning'}>
                    {source.trend === 'down' ? '↓ Reducing' : source.trend === 'stable' ? '→ Stable' : '↑ Increasing'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-dark-100 mb-6">Reduction Initiatives</h2>
          <div className="space-y-4">
            {reductionInitiatives.map((init) => (
              <div key={init.name} className="p-3 rounded-xl bg-dark-800/50 border border-glass-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-dark-100">{init.name}</span>
                  <StatusBadge status={init.status === 'on-track' ? 'success' : init.status === 'at-risk' ? 'warning' : 'info'} label={init.status} size="sm" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-dark-700 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${
                      init.status === 'on-track' ? 'bg-accent-500' : init.status === 'at-risk' ? 'bg-warning' : 'bg-info'
                    }`} style={{ width: `${init.progress}%` }} />
                  </div>
                  <span className="text-xs text-dark-500">{init.impact}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-dark-100 mb-6">Regulatory Compliance</h2>
          <div className="space-y-4">
            {regulatoryCompliance.map((reg) => (
              <div key={reg.regulation} className="p-3 rounded-xl bg-dark-800/50 border border-glass-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-dark-100">{reg.regulation}</span>
                  <StatusBadge status={reg.status === 'compliant' ? 'success' : 'warning'} label={reg.status} size="sm" />
                </div>
                <div className="flex items-center justify-between text-xs text-dark-500 mb-2">
                  <span>Deadline: {reg.deadline}</span>
                  <span>Progress: {reg.progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-dark-700 rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-primary-500" style={{ width: `${reg.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}