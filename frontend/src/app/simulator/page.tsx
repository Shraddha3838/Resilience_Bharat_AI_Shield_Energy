'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Beaker, Play, Save, BarChart3, TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Settings, Download } from 'lucide-react'
import StatsCard from '../components/ui/StatsCard'
import StatusBadge from '../components/ui/StatusBadge'

const scenarioPresets = [
  { id: 'supplier_failure', name: 'Supplier Failure Impact', category: 'Supply Chain', icon: '🏭', severity: 'high' },
  { id: 'price_surge', name: 'Raw Material Price Surge', category: 'Market', icon: '📈', severity: 'medium' },
  { id: 'demand_spike', name: 'Demand Spike Scenario', category: 'Market', icon: '📊', severity: 'low' },
  { id: 'regulatory', name: 'Regulatory Change Impact', category: 'Compliance', icon: '⚖️', severity: 'medium' },
  { id: 'disruption', name: 'Logistics Disruption', category: 'Operations', icon: '🚚', severity: 'high' },
  { id: 'energy_crisis', name: 'Energy Cost Crisis', category: 'Market', icon: '⚡', severity: 'high' },
]

const simulationResults = {
  revenue: { baseline: '$245M', scenario: '$198M', impact: '-19.2%' },
  costs: { baseline: '$182M', scenario: '$214M', impact: '+17.6%' },
  emissions: { baseline: '4,281t', scenario: '3,892t', impact: '-9.1%' },
  efficiency: { baseline: '87.3%', scenario: '72.1%', impact: '-17.4%' },
}

export default function SimulatorPage() {
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const handleRunSimulation = () => {
    if (!selectedScenario) return
    setIsRunning(true)
    setShowResults(false)
    setTimeout(() => {
      setIsRunning(false)
      setShowResults(true)
    }, 2500)
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="dashboard-header">Scenario Simulator</h1>
          <p className="text-dark-400 mt-1">What-if analysis for supply chain, market & operational scenarios</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary flex items-center gap-2"><Save className="w-4 h-4" /> Save Scenario</button>
          <button className="btn-secondary flex items-center gap-2"><Download className="w-4 h-4" /> Export</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scenario Selection */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-dark-100 mb-4">Scenario Library</h2>
          <div className="space-y-2">
            {scenarioPresets.map((scenario) => (
              <button
                key={scenario.id}
                onClick={() => setSelectedScenario(scenario.id)}
                className={`w-full p-3 rounded-xl border text-left transition-all ${
                  selectedScenario === scenario.id
                    ? 'bg-primary-500/10 border-primary-500/30 text-primary-400'
                    : 'bg-dark-800/50 border-glass-200 text-dark-400 hover:bg-glass-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{scenario.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{scenario.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-dark-500">{scenario.category}</span>
                      <StatusBadge status={scenario.severity as any} size="sm" />
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Simulation Controls & Results */}
        <div className="lg:col-span-2 space-y-6">
          {/* Controls */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold text-dark-100 mb-4">Simulation Controls</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="metric-label">Impact Severity</label>
                  <select className="input-field mt-1">
                    <option>Low Impact (±5-10%)</option>
                    <option>Medium Impact (±10-20%)</option>
                    <option>High Impact (±20-30%)</option>
                  </select>
                </div>
                <div>
                  <label className="metric-label">Time Horizon</label>
                  <select className="input-field mt-1">
                    <option>1 Month</option>
                    <option>3 Months</option>
                    <option>6 Months</option>
                    <option>12 Months</option>
                  </select>
                </div>
              </div>
              <button
                onClick={handleRunSimulation}
                disabled={!selectedScenario || isRunning}
                className="btn-primary w-full flex items-center justify-center gap-2 py-3"
              >
                {isRunning ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Running Simulation...</>
                ) : (
                  <><Play className="w-4 h-4" /> Run Simulation</>
                )}
              </button>
            </div>
          </div>

          {/* Results */}
          {showResults && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-dark-100">Simulation Results</h2>
                <StatusBadge status="success" label="Analysis Complete" />
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-dark-800/50 border border-glass-200">
                  <p className="text-xs text-dark-500 mb-1">Revenue Impact</p>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-dark-100">{simulationResults.revenue.scenario}</span>
                    <span className="text-xs text-danger flex items-center gap-1">
                      <TrendingDown className="w-3 h-3" /> {simulationResults.revenue.impact}
                    </span>
                  </div>
                  <p className="text-xs text-dark-500 mt-1">Baseline: {simulationResults.revenue.baseline}</p>
                </div>
                <div className="p-4 rounded-xl bg-dark-800/50 border border-glass-200">
                  <p className="text-xs text-dark-500 mb-1">Cost Impact</p>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-dark-100">{simulationResults.costs.scenario}</span>
                    <span className="text-xs text-danger flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> {simulationResults.costs.impact}
                    </span>
                  </div>
                  <p className="text-xs text-dark-500 mt-1">Baseline: {simulationResults.costs.baseline}</p>
                </div>
                <div className="p-4 rounded-xl bg-dark-800/50 border border-glass-200">
                  <p className="text-xs text-dark-500 mb-1">Emissions Impact</p>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-dark-100">{simulationResults.emissions.scenario}</span>
                    <span className="text-xs text-accent-500 flex items-center gap-1">
                      <TrendingDown className="w-3 h-3" /> {simulationResults.emissions.impact}
                    </span>
                  </div>
                  <p className="text-xs text-dark-500 mt-1">Baseline: {simulationResults.emissions.baseline}</p>
                </div>
                <div className="p-4 rounded-xl bg-dark-800/50 border border-glass-200">
                  <p className="text-xs text-dark-500 mb-1">Efficiency Impact</p>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-dark-100">{simulationResults.efficiency.scenario}</span>
                    <span className="text-xs text-danger flex items-center gap-1">
                      <TrendingDown className="w-3 h-3" /> {simulationResults.efficiency.impact}
                    </span>
                  </div>
                  <p className="text-xs text-dark-500 mt-1">Baseline: {simulationResults.efficiency.baseline}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-warning/10 border border-warning/20">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-warning mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-warning">Recommended Action</p>
                    <p className="text-xs text-dark-400 mt-1">
                      Based on this scenario, we recommend diversifying supplier base and increasing 
                      safety stock by 25% to mitigate supply chain disruption risks. Consider 
                      accelerating the alternate supplier qualification process.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}