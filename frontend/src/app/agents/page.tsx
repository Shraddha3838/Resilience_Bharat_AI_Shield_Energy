'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BrainCircuit, Bot, MessageSquare, Activity, Zap, BarChart3, Play, Square, Clock, CheckCircle, AlertTriangle } from 'lucide-react'
import StatsCard from '../components/ui/StatsCard'
import StatusBadge from '../components/ui/StatusBadge'

const agentStats = [
  { title: 'Active Agents', value: '8', change: 2, changeLabel: 'all operational', icon: <Bot className="w-5 h-5 text-accent-400" />, color: 'accent' },
  { title: 'Tasks Processed', value: '1,847', change: 23.5, changeLabel: 'today', icon: <Activity className="w-5 h-5 text-blue-400" />, color: 'blue' },
  { title: 'Avg Response Time', value: '1.2s', change: -15.3, changeLabel: 'faster this week', icon: <Zap className="w-5 h-5 text-purple-400" />, color: 'purple' },
  { title: 'Success Rate', value: '99.2%', change: 0.3, changeLabel: 'task completion', icon: <CheckCircle className="w-5 h-5 text-emerald-400" />, color: 'emerald' },
]

const agents = [
  {
    id: 'battery_agent',
    name: 'Battery Agent',
    description: 'Battery health prediction, degradation analysis & charging optimization',
    status: 'active',
    tasksCompleted: 12458,
    accuracy: 97.2,
    lastActive: 'Just now',
    color: 'from-accent-500 to-emerald-500',
  },
  {
    id: 'fleet_agent',
    name: 'Fleet Agent',
    description: 'Fleet electrification analysis, routing optimization & procurement',
    status: 'active',
    tasksCompleted: 8921,
    accuracy: 95.8,
    lastActive: 'Just now',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'supplier_agent',
    name: 'Supplier Agent',
    description: 'Supply chain risk analysis, traceability & supplier intelligence',
    status: 'active',
    tasksCompleted: 6734,
    accuracy: 94.5,
    lastActive: '2m ago',
    color: 'from-purple-500 to-violet-500',
  },
  {
    id: 'manufacturing_agent',
    name: 'Manufacturing Agent',
    description: 'Production quality analysis, KPI monitoring & process optimization',
    status: 'active',
    tasksCompleted: 5412,
    accuracy: 96.1,
    lastActive: '1m ago',
    color: 'from-amber-500 to-orange-500',
  },
  {
    id: 'carbon_agent',
    name: 'Carbon Agent',
    description: 'Carbon emissions tracking, net zero reporting & reduction planning',
    status: 'active',
    tasksCompleted: 3897,
    accuracy: 98.4,
    lastActive: '3m ago',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'maintenance_agent',
    name: 'Maintenance Agent',
    description: 'Predictive maintenance scheduling, asset health & repair optimization',
    status: 'active',
    tasksCompleted: 7234,
    accuracy: 96.8,
    lastActive: 'Just now',
    color: 'from-rose-500 to-pink-500',
  },
  {
    id: 'procurement_agent',
    name: 'Procurement Agent',
    description: 'Strategic procurement optimization & vendor management',
    status: 'idle',
    tasksCompleted: 2567,
    accuracy: 93.6,
    lastActive: '15m ago',
    color: 'from-cyan-500 to-sky-500',
  },
  {
    id: 'executive_agent',
    name: 'Executive Agent',
    description: 'Executive reporting, KPI analysis & strategic recommendations',
    status: 'active',
    tasksCompleted: 1890,
    accuracy: 97.9,
    lastActive: '5m ago',
    color: 'from-primary-500 to-indigo-500',
  },
]

const recentTasks = [
  { agent: 'Battery Agent', task: 'Battery B-2042 degradation analysis', status: 'completed', time: '2m ago', result: 'Replacement recommended' },
  { agent: 'Fleet Agent', task: 'Route optimization for 12 vehicles', status: 'completed', time: '5m ago', result: '12% efficiency gain' },
  { agent: 'Carbon Agent', task: 'Monthly emissions report generation', status: 'running', time: '8m ago', result: 'Processing...' },
  { agent: 'Supplier Agent', task: 'New supplier risk assessment', status: 'completed', time: '12m ago', result: 'Score: 82/100' },
  { agent: 'Maintenance Agent', task: 'Predictive maintenance schedule', status: 'pending', time: '15m ago', result: 'Queued' },
]

export default function AgentsPage() {
  const [selectedAgent, setSelectedAgent] = useState<string>(agents[0].id)
  const [isOrchestrating, setIsOrchestrating] = useState(false)

  const selectedAgentData = agents.find(a => a.id === selectedAgent)

  const handleOrchestrate = () => {
    setIsOrchestrating(true)
    setTimeout(() => setIsOrchestrating(false), 3000)
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="dashboard-header">AI Agent System</h1>
          <p className="text-dark-400 mt-1">Multi-agent orchestration for autonomous EV supply chain intelligence</p>
        </div>
        <button
          onClick={handleOrchestrate}
          disabled={isOrchestrating}
          className="btn-primary flex items-center gap-2"
        >
          {isOrchestrating ? (
            <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Orchestrating...</>
          ) : (
            <><Play className="w-4 h-4" /> Orchestrate All Agents</>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {agentStats.map((stat, i) => (
          <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <StatsCard {...stat} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Agent List */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-dark-100 mb-4">AI Agents</h2>
          <div className="space-y-2">
            {agents.map((agent) => (
              <button
                key={agent.id}
                onClick={() => setSelectedAgent(agent.id)}
                className={`w-full p-3 rounded-xl border text-left transition-all ${
                  selectedAgent === agent.id
                    ? 'bg-primary-500/10 border-primary-500/30'
                    : 'bg-dark-800/50 border-glass-200 hover:bg-glass-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${agent.color} flex items-center justify-center`}>
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-dark-100 truncate">{agent.name}</span>
                      <StatusBadge status={agent.status === 'active' ? 'success' : 'warning'} size="sm" pulse={agent.status === 'active'} />
                    </div>
                    <p className="text-xs text-dark-500 truncate mt-0.5">{agent.tasksCompleted.toLocaleString()} tasks</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Agent Details & Activity */}
        <div className="lg:col-span-2 space-y-6">
          {selectedAgentData && (
            <motion.div
              key={selectedAgentData.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${selectedAgentData.color} flex items-center justify-center`}>
                  <BrainCircuit className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold text-dark-100">{selectedAgentData.name}</h2>
                    <StatusBadge status={selectedAgentData.status === 'active' ? 'success' : 'warning'} label={selectedAgentData.status} pulse={selectedAgentData.status === 'active'} />
                  </div>
                  <p className="text-sm text-dark-400 mt-1">{selectedAgentData.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="p-3 rounded-lg bg-dark-800/50 text-center">
                  <p className="text-2xl font-bold text-dark-100">{selectedAgentData.tasksCompleted.toLocaleString()}</p>
                  <p className="text-xs text-dark-500">Tasks Completed</p>
                </div>
                <div className="p-3 rounded-lg bg-dark-800/50 text-center">
                  <p className="text-2xl font-bold text-accent-400">{selectedAgentData.accuracy}%</p>
                  <p className="text-xs text-dark-500">Accuracy Rate</p>
                </div>
                <div className="p-3 rounded-lg bg-dark-800/50 text-center">
                  <p className="text-2xl font-bold text-dark-100">{selectedAgentData.lastActive}</p>
                  <p className="text-xs text-dark-500">Last Active</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button className="btn-primary flex-1 flex items-center justify-center gap-2">
                  <Play className="w-4 h-4" /> Run Task
                </button>
                <button className="btn-secondary flex-1 flex items-center justify-center gap-2">
                  <BarChart3 className="w-4 h-4" /> View Analytics
                </button>
              </div>
            </motion.div>
          )}

          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-dark-100">Recent Agent Activity</h2>
              <button className="btn-ghost text-sm">View All</button>
            </div>
            <div className="space-y-2">
              {recentTasks.map((task, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-glass-100 transition-colors">
                  <StatusBadge status={task.status === 'completed' ? 'success' : task.status === 'running' ? 'info' : 'neutral'} size="sm" pulse={task.status === 'running'} />
                  <div className="flex-1">
                    <p className="text-sm text-dark-100">{task.task}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-dark-500">{task.agent}</span>
                      <span className="text-xs text-dark-600">·</span>
                      <span className="text-xs text-dark-500">{task.result}</span>
                    </div>
                  </div>
                  <span className="text-xs text-dark-500 whitespace-nowrap">{task.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}