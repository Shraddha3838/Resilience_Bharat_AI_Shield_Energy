'use client'
import { motion } from 'framer-motion'
import { Battery, Activity, Thermometer, Zap, AlertTriangle, Clock, Shield, BarChart3 } from 'lucide-react'
import StatsCard from '../components/ui/StatsCard'
import StatusBadge from '../components/ui/StatusBadge'

const batteryStats = [
  { title: 'Avg State of Health', value: '92.8%', change: -1.3, changeLabel: 'this quarter', icon: <Battery className="w-5 h-5 text-accent-400" />, color: 'accent' },
  { title: 'Critical Batteries', value: '3', change: 2, changeLabel: 'need immediate attention', icon: <AlertTriangle className="w-5 h-5 text-danger" />, color: 'rose' },
  { title: 'Avg Temperature', value: '32.4°C', change: 0.8, changeLabel: 'above optimal', icon: <Thermometer className="w-5 h-5 text-amber-400" />, color: 'amber' },
  { title: 'RUL Average', value: '847 days', change: -5.2, changeLabel: 'remaining useful life', icon: <Clock className="w-5 h-5 text-blue-400" />, color: 'blue' },
]

const batteries = [
  { id: 'B-2038', asset: 'EV-042', soh: 94.2, temp: 31.2, cycles: 342, resistance: 1.8, risk: 'low', rul: 1240 },
  { id: 'B-2039', asset: 'EV-043', soh: 91.8, temp: 33.5, cycles: 521, resistance: 2.1, risk: 'low', rul: 980 },
  { id: 'B-2040', asset: 'EV-044', soh: 87.3, temp: 35.8, cycles: 723, resistance: 2.8, risk: 'medium', rul: 720 },
  { id: 'B-2041', asset: 'EV-045', soh: 78.6, temp: 38.2, cycles: 1024, resistance: 3.5, risk: 'high', rul: 420 },
  { id: 'B-2042', asset: 'EV-046', soh: 72.1, temp: 41.5, cycles: 1342, resistance: 4.2, risk: 'critical', rul: 180 },
  { id: 'B-2043', asset: 'EV-047', soh: 96.1, temp: 29.8, cycles: 156, resistance: 1.5, risk: 'low', rul: 1450 },
]

const degradationFactors = [
  { factor: 'Cycle Aging', impact: 42, description: 'Depth of discharge cycles' },
  { factor: 'Thermal Stress', impact: 28, description: 'High temperature exposure' },
  { factor: 'Calendar Aging', impact: 18, description: 'Time-based degradation' },
  { factor: 'Overcharge Events', impact: 8, description: 'Voltage exceedances' },
  { factor: 'Internal Resistance', impact: 4, description: 'Impedance growth' },
]

export default function BatteryDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="dashboard-header">Battery Dashboard</h1>
          <p className="text-dark-400 mt-1">Battery health monitoring, degradation analysis & lifecycle management</p>
        </div>
        <StatusBadge status="warning" label="3 Batteries Critical" pulse />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {batteryStats.map((stat, i) => (
          <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <StatsCard {...stat} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-dark-100">Battery Health Overview</h2>
            <button className="btn-primary text-sm">Run Analysis</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-dark-500 uppercase tracking-wider">
                  <th className="text-left py-3 px-2">Battery ID</th>
                  <th className="text-left py-3 px-2">Asset</th>
                  <th className="text-left py-3 px-2">SOH</th>
                  <th className="text-left py-3 px-2">Temp</th>
                  <th className="text-left py-3 px-2">Cycles</th>
                  <th className="text-left py-3 px-2">Resistance</th>
                  <th className="text-left py-3 px-2">Risk</th>
                  <th className="text-left py-3 px-2">RUL</th>
                </tr>
              </thead>
              <tbody>
                {batteries.map((b) => (
                  <tr key={b.id} className="border-t border-glass-200 hover:bg-glass-100 transition-colors">
                    <td className="py-3 px-2 text-sm font-medium text-dark-100">{b.id}</td>
                    <td className="py-3 px-2 text-sm text-dark-400">{b.asset}</td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-dark-700 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${b.soh > 85 ? 'bg-accent-500' : b.soh > 75 ? 'bg-warning' : 'bg-danger'}`} style={{ width: `${b.soh}%` }} />
                        </div>
                        <span className="text-xs text-dark-400">{b.soh}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-sm text-dark-400">{b.temp}°C</td>
                    <td className="py-3 px-2 text-sm text-dark-400">{b.cycles.toLocaleString()}</td>
                    <td className="py-3 px-2 text-sm text-dark-400">{b.resistance}mΩ</td>
                    <td className="py-3 px-2">
                      <StatusBadge status={b.risk as any} size="sm" />
                    </td>
                    <td className="py-3 px-2 text-sm text-dark-400">{b.rul}d</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold text-dark-100 mb-4">Degradation Factors</h2>
            <div className="space-y-4">
              {degradationFactors.map((factor) => (
                <div key={factor.factor}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-dark-400">{factor.factor}</span>
                    <span className="text-dark-100 font-medium">{factor.impact}%</span>
                  </div>
                  <div className="w-full h-2 bg-dark-700 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500" style={{ width: `${factor.impact}%` }} />
                  </div>
                  <p className="text-xs text-dark-500 mt-0.5">{factor.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold text-dark-100 mb-4">Charging Recommendations</h2>
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-dark-800/50 border border-glass-200">
                <p className="text-sm font-medium text-accent-400">Optimal Charge: 80%</p>
                <p className="text-xs text-dark-400 mt-1">Recommended to extend battery life by 15%</p>
              </div>
              <div className="p-3 rounded-xl bg-dark-800/50 border border-glass-200">
                <p className="text-sm font-medium text-warning">Avoid Fast Charging {'>'}85%</p>
                <p className="text-xs text-dark-400 mt-1">Increases degradation rate by 2.3x</p>
              </div>
              <div className="p-3 rounded-xl bg-dark-800/50 border border-glass-200">
                <p className="text-sm font-medium text-info">Best Charging Window: 10PM - 6AM</p>
                <p className="text-xs text-dark-400 mt-1">Lower grid carbon intensity & cost</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}