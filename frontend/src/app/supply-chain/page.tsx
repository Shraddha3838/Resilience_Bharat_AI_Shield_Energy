'use client'
import { motion } from 'framer-motion'
import { GitBranch, Globe, Shield, Truck, AlertTriangle, TrendingUp, Package, Users } from 'lucide-react'
import StatsCard from '../components/ui/StatsCard'
import StatusBadge from '../components/ui/StatusBadge'

const scStats = [
  { title: 'Active Suppliers', value: '847', change: 12, changeLabel: 'qualified vendors', icon: <Users className="w-5 h-5 text-blue-400" />, color: 'blue' },
  { title: 'Supply Chain Risk', value: '18/100', change: -3, changeLabel: 'risk score improved', icon: <Shield className="w-5 h-5 text-accent-400" />, color: 'accent' },
  { title: 'On-Time Delivery', value: '94.7%', change: 2.1, changeLabel: 'this quarter', icon: <Truck className="w-5 h-5 text-purple-400" />, color: 'purple' },
  { title: 'Material Shortages', value: '3', change: -5, changeLabel: 'active alerts', icon: <AlertTriangle className="w-5 h-5 text-amber-400" />, color: 'amber' },
]

const topSuppliers = [
  { name: 'Li-ion Cells Corp', region: 'China', risk: 'medium', performance: 94, leadTime: '45d', spend: '$12.4M' },
  { name: 'Rare Earth Materials', region: 'Australia', risk: 'low', performance: 97, leadTime: '28d', spend: '$8.2M' },
  { name: 'Semiconductor Fab', region: 'Taiwan', risk: 'high', performance: 82, leadTime: '60d', spend: '$15.7M' },
  { name: 'Aluminum Extrusions', region: 'UAE', risk: 'low', performance: 96, leadTime: '21d', spend: '$5.1M' },
  { name: 'Copper Winding', region: 'Chile', risk: 'medium', performance: 89, leadTime: '35d', spend: '$3.8M' },
]

const traceabilityMetrics = [
  { stage: 'Raw Material Extraction', score: 92, status: 'excellent' },
  { stage: 'Component Manufacturing', score: 88, status: 'good' },
  { stage: 'Assembly', score: 95, status: 'excellent' },
  { stage: 'Logistics', score: 78, status: 'needs-improvement' },
  { stage: 'End-of-Life Recycling', score: 65, status: 'needs-improvement' },
]

export default function SupplyChainDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="dashboard-header">Supply Chain Dashboard</h1>
          <p className="text-dark-400 mt-1">Supplier risk management, traceability & material intelligence</p>
        </div>
        <StatusBadge status="warning" label="3 Active Alerts" pulse />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {scStats.map((stat, i) => (
          <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <StatsCard {...stat} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-dark-100">Top Suppliers</h2>
            <button className="btn-primary text-sm">Manage Suppliers</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-dark-500 uppercase tracking-wider">
                  <th className="text-left py-3 px-2">Supplier</th>
                  <th className="text-left py-3 px-2">Region</th>
                  <th className="text-left py-3 px-2">Risk</th>
                  <th className="text-left py-3 px-2">Performance</th>
                  <th className="text-left py-3 px-2">Lead Time</th>
                  <th className="text-left py-3 px-2">Annual Spend</th>
                </tr>
              </thead>
              <tbody>
                {topSuppliers.map((s) => (
                  <tr key={s.name} className="border-t border-glass-200 hover:bg-glass-100 transition-colors">
                    <td className="py-3 px-2 text-sm font-medium text-dark-100">{s.name}</td>
                    <td className="py-3 px-2 text-sm text-dark-400">{s.region}</td>
                    <td className="py-3 px-2">
                      <StatusBadge status={s.risk as any} size="sm" />
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-dark-700 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${s.performance > 90 ? 'bg-accent-500' : s.performance > 80 ? 'bg-warning' : 'bg-danger'}`} style={{ width: `${s.performance}%` }} />
                        </div>
                        <span className="text-xs text-dark-400">{s.performance}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-sm text-dark-400">{s.leadTime}</td>
                    <td className="py-3 px-2 text-sm text-dark-400">{s.spend}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-dark-100 mb-6">Traceability Score</h2>
          <div className="space-y-4">
            {traceabilityMetrics.map((metric) => (
              <div key={metric.stage}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-dark-400">{metric.stage}</span>
                  <StatusBadge status={metric.status === 'excellent' ? 'success' : metric.status === 'good' ? 'info' : 'warning'} label={`${metric.score}/100`} size="sm" />
                </div>
                <div className="w-full h-2 bg-dark-700 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${
                    metric.score > 85 ? 'bg-accent-500' : metric.score > 70 ? 'bg-warning' : 'bg-danger'
                  }`} style={{ width: `${metric.score}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}