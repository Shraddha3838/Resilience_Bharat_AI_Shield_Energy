'use client'
import { motion } from 'framer-motion'
import { Factory, Gauge, Package, TrendingUp, AlertTriangle, CheckCircle, Clock, BarChart3 } from 'lucide-react'
import StatsCard from '../components/ui/StatsCard'
import StatusBadge from '../components/ui/StatusBadge'

const mfgStats = [
  { title: 'Production Volume', value: '12,847', change: 3.2, changeLabel: 'units this month', icon: <Package className="w-5 h-5 text-blue-400" />, color: 'blue' },
  { title: 'Quality Rate', value: '98.7%', change: 0.5, changeLabel: 'yield improvement', icon: <CheckCircle className="w-5 h-5 text-accent-400" />, color: 'accent' },
  { title: 'OEE Score', value: '87.3%', change: 2.1, changeLabel: 'overall equipment eff.', icon: <Gauge className="w-5 h-5 text-purple-400" />, color: 'purple' },
  { title: 'Defect Rate', value: '1.3%', change: -0.4, changeLabel: 'reduction achieved', icon: <AlertTriangle className="w-5 h-5 text-amber-400" />, color: 'amber' },
]

const productionLines = [
  { line: 'Assembly A1', status: 'running', output: 342, target: 400, quality: 99.2, oee: 92, downtime: '2.3%' },
  { line: 'Assembly A2', status: 'running', output: 378, target: 400, quality: 98.7, oee: 89, downtime: '3.1%' },
  { line: 'Battery Pack', status: 'running', output: 156, target: 200, quality: 97.8, oee: 85, downtime: '4.2%' },
  { line: 'Motor Assembly', status: 'idle', output: 0, target: 150, quality: 0, oee: 0, downtime: '100%' },
  { line: 'Quality Check', status: 'running', output: 876, target: 900, quality: 99.8, oee: 95, downtime: '1.8%' },
  { line: 'Packaging', status: 'running', output: 412, target: 450, quality: 99.5, oee: 91, downtime: '2.7%' },
]

const qualityIssues = [
  { issue: 'Cell voltage deviation', occurrences: 12, severity: 'medium', trend: 'stable' },
  { issue: 'Welding inconsistency', occurrences: 8, severity: 'high', trend: 'decreasing' },
  { issue: 'Coolant leak detection', occurrences: 3, severity: 'critical', trend: 'increasing' },
]

export default function ManufacturingDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="dashboard-header">Manufacturing Dashboard</h1>
          <p className="text-dark-400 mt-1">Production quality monitoring, KPIs & process optimization</p>
        </div>
        <StatusBadge status="success" label="All Lines Operational" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {mfgStats.map((stat, i) => (
          <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <StatsCard {...stat} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-dark-100">Production Lines</h2>
            <button className="btn-primary text-sm">View Details</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-dark-500 uppercase tracking-wider">
                  <th className="text-left py-3 px-2">Line</th>
                  <th className="text-left py-3 px-2">Status</th>
                  <th className="text-left py-3 px-2">Output</th>
                  <th className="text-left py-3 px-2">Target</th>
                  <th className="text-left py-3 px-2">Quality</th>
                  <th className="text-left py-3 px-2">OEE</th>
                  <th className="text-left py-3 px-2">Downtime</th>
                </tr>
              </thead>
              <tbody>
                {productionLines.map((line) => (
                  <tr key={line.line} className="border-t border-glass-200 hover:bg-glass-100 transition-colors">
                    <td className="py-3 px-2 text-sm font-medium text-dark-100">{line.line}</td>
                    <td className="py-3 px-2">
                      <StatusBadge status={line.status === 'running' ? 'success' : 'warning'} label={line.status} size="sm" />
                    </td>
                    <td className="py-3 px-2 text-sm text-dark-400">{line.output.toLocaleString()}</td>
                    <td className="py-3 px-2 text-sm text-dark-400">{line.target.toLocaleString()}</td>
                    <td className="py-3 px-2 text-sm text-dark-400">{line.quality}%</td>
                    <td className="py-3 px-2 text-sm text-dark-400">{line.oee}%</td>
                    <td className="py-3 px-2 text-sm text-dark-400">{line.downtime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-dark-100 mb-4">Quality Issues</h2>
          <div className="space-y-3">
            {qualityIssues.map((issue) => (
              <div key={issue.issue} className="p-3 rounded-xl bg-dark-800/50 border border-glass-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-dark-100">{issue.issue}</span>
                  <StatusBadge status={issue.severity === 'critical' ? 'danger' : issue.severity === 'high' ? 'warning' : 'info'} label={issue.severity} size="sm" />
                </div>
                <div className="flex items-center justify-between text-xs text-dark-500">
                  <span>{issue.occurrences} occurrences</span>
                  <span className={issue.trend === 'decreasing' ? 'text-accent-400' : issue.trend === 'increasing' ? 'text-danger' : 'text-dark-400'}>
                    {issue.trend === 'decreasing' ? '↓ Improving' : issue.trend === 'increasing' ? '↑ Worsening' : '→ Stable'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}