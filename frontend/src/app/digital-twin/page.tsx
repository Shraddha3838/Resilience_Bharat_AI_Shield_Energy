'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Cpu, Activity, Globe, Zap, Clock, RefreshCw, Play, Pause, Settings, BarChart3 } from 'lucide-react'
import StatsCard from '../components/ui/StatsCard'
import StatusBadge from '../components/ui/StatusBadge'

const twinStats = [
  { title: 'Twin Status', value: 'Synchronized', change: 0, changeLabel: 'real-time sync active', icon: <Activity className="w-5 h-5 text-accent-400" />, color: 'accent' },
  { title: 'Data Points', value: '1.2M', change: 15.3, changeLabel: 'IoT streams processed', icon: <Globe className="w-5 h-5 text-blue-400" />, color: 'blue' },
  { title: 'Simulation Accuracy', value: '98.7%', change: 0.8, changeLabel: 'model confidence', icon: <Cpu className="w-5 h-5 text-purple-400" />, color: 'purple' },
  { title: 'Active Simulations', value: '4', change: 2, changeLabel: 'running scenarios', icon: <Zap className="w-5 h-5 text-amber-400" />, color: 'amber' },
]

const systemLayers = [
  { name: 'Physical Assets', status: 'connected', entities: 128, lastSync: '2s ago' },
  { name: 'IoT Sensors', status: 'connected', entities: 2847, lastSync: '1s ago' },
  { name: 'Data Pipeline', status: 'connected', entities: 12, lastSync: '3s ago' },
  { name: 'AI Models', status: 'active', entities: 8, lastSync: '5s ago' },
  { name: 'Visualization', status: 'active', entities: 6, lastSync: '2s ago' },
]

const simulationScenarios = [
  { name: 'Supply Chain Disruption', status: 'completed', impact: 'High', duration: '2h 15m', confidence: 94 },
  { name: 'Battery Degradation Forecast', status: 'running', impact: 'Medium', duration: '45m', confidence: 87 },
  { name: 'Fleet Route Optimization', status: 'running', impact: 'Low', duration: '1h 30m', confidence: 92 },
  { name: 'Manufacturing Throughput', status: 'pending', impact: 'Medium', duration: '3h', confidence: 0 },
]

export default function DigitalTwinPage() {
  const [isSimulating, setIsSimulating] = useState(false)

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="dashboard-header">Digital Twin</h1>
          <p className="text-dark-400 mt-1">Real-time virtual representation of physical assets & systems</p>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status="success" label="Live" pulse />
          <button
            onClick={() => setIsSimulating(!isSimulating)}
            className={`btn-primary flex items-center gap-2 ${isSimulating ? 'bg-danger hover:bg-red-600' : ''}`}
          >
            {isSimulating ? <><Pause className="w-4 h-4" /> Pause Simulation</> : <><Play className="w-4 h-4" /> Start Simulation</>}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {twinStats.map((stat, i) => (
          <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <StatsCard {...stat} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-dark-100">System Architecture</h2>
            <button className="btn-ghost text-sm"><RefreshCw className="w-4 h-4" /></button>
          </div>
          <div className="space-y-3">
            {systemLayers.map((layer, i) => (
              <div key={layer.name} className="flex items-center gap-4 p-4 rounded-xl bg-dark-800/50 border border-glass-200">
                <div className={`w-3 h-3 rounded-full ${layer.status === 'connected' ? 'bg-accent-500 animate-pulse' : 'bg-info'}`} />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-dark-100">{layer.name}</span>
                    <StatusBadge status={layer.status === 'connected' ? 'success' : 'info'} label={layer.status} size="sm" />
                  </div>
                  <div className="flex items-center gap-4 mt-1 text-xs text-dark-500">
                    <span>{layer.entities.toLocaleString()} entities</span>
                    <span>Synced {layer.lastSync}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-dark-100 mb-4">Simulation Scenarios</h2>
          <div className="space-y-3">
            {simulationScenarios.map((scenario, i) => (
              <div key={i} className="p-3 rounded-xl bg-dark-800/50 border border-glass-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-dark-100">{scenario.name}</span>
                  <StatusBadge status={scenario.status === 'running' ? 'info' : scenario.status === 'completed' ? 'success' : 'neutral'} label={scenario.status} size="sm" />
                </div>
                <div className="flex items-center justify-between text-xs text-dark-500">
                  <span>Impact: {scenario.impact}</span>
                  <span>Duration: {scenario.duration}</span>
                </div>
                {scenario.confidence > 0 && (
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex-1 h-1.5 bg-dark-700 rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-primary-500" style={{ width: `${scenario.confidence}%` }} />
                    </div>
                    <span className="text-xs text-dark-500">{scenario.confidence}% confidence</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}