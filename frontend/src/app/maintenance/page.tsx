'use client'
import { motion } from 'framer-motion'
import { Wrench, Clock, AlertTriangle, CheckCircle, Calendar, Shield, Activity } from 'lucide-react'
import StatsCard from '../components/ui/StatsCard'
import StatusBadge from '../components/ui/StatusBadge'

const maintStats = [
  { title: 'Scheduled Maintenance', value: '24', change: 8, changeLabel: 'this week', icon: <Calendar className="w-5 h-5 text-blue-400" />, color: 'blue' },
  { title: 'Overdue Tasks', value: '12', change: -5, changeLabel: 'reduced from last week', icon: <AlertTriangle className="w-5 h-5 text-danger" />, color: 'rose' },
  { title: 'MTBF', value: '847h', change: 3.2, changeLabel: 'mean time between failure', icon: <Activity className="w-5 h-5 text-accent-400" />, color: 'accent' },
  { title: 'MTTR', value: '4.2h', change: -8.1, changeLabel: 'mean time to repair', icon: <Clock className="w-5 h-5 text-amber-400" />, color: 'amber' },
]

const maintenanceTasks = [
  { id: 'MT-001', asset: 'EV-042', type: 'Battery Check', priority: 'critical', status: 'in-progress', due: '2024-01-15', assigned: 'Tech Team A' },
  { id: 'MT-002', asset: 'EV-045', type: 'Motor Service', priority: 'high', status: 'scheduled', due: '2024-01-18', assigned: 'Tech Team B' },
  { id: 'MT-003', asset: 'Line A1', type: 'Calibration', priority: 'medium', status: 'overdue', due: '2024-01-10', assigned: 'Tech Team C' },
  { id: 'MT-004', asset: 'EV-048', type: 'Tire Replacement', priority: 'low', status: 'scheduled', due: '2024-01-22', assigned: 'Tech Team A' },
  { id: 'MT-005', asset: 'B-2042', type: 'Battery Replacement', priority: 'critical', status: 'pending', due: '2024-01-14', assigned: 'Tech Team B' },
]

const predictiveAlerts = [
  { component: 'Motor Bearing EV-042', probability: 87, eta: '12 days', severity: 'high' },
  { component: 'Coolant Pump B-2040', probability: 72, eta: '25 days', severity: 'medium' },
  { component: 'Brake System EV-046', probability: 64, eta: '30 days', severity: 'medium' },
  { component: 'Inverter Module', probability: 91, eta: '5 days', severity: 'critical' },
]

export default function MaintenanceDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="dashboard-header">Maintenance Dashboard</h1>
          <p className="text-dark-400 mt-1">Predictive maintenance, scheduling & task management</p>
        </div>
        <StatusBadge status="warning" label="12 Tasks Overdue" pulse />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {maintStats.map((stat, i) => (
          <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <StatsCard {...stat} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-dark-100">Maintenance Tasks</h2>
            <button className="btn-primary text-sm">Schedule New</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-dark-500 uppercase tracking-wider">
                  <th className="text-left py-3 px-2">Task ID</th>
                  <th className="text-left py-3 px-2">Asset</th>
                  <th className="text-left py-3 px-2">Type</th>
                  <th className="text-left py-3 px-2">Priority</th>
                  <th className="text-left py-3 px-2">Status</th>
                  <th className="text-left py-3 px-2">Due Date</th>
                  <th className="text-left py-3 px-2">Assigned</th>
                </tr>
              </thead>
              <tbody>
                {maintenanceTasks.map((task) => (
                  <tr key={task.id} className="border-t border-glass-200 hover:bg-glass-100 transition-colors">
                    <td className="py-3 px-2 text-sm font-medium text-dark-100">{task.id}</td>
                    <td className="py-3 px-2 text-sm text-dark-400">{task.asset}</td>
                    <td className="py-3 px-2 text-sm text-dark-400">{task.type}</td>
                    <td className="py-3 px-2">
                      <StatusBadge status={task.priority as any} size="sm" />
                    </td>
                    <td className="py-3 px-2">
                      <StatusBadge status={task.status === 'in-progress' ? 'info' : task.status === 'scheduled' ? 'success' : task.status === 'overdue' ? 'danger' : 'warning'} label={task.status} size="sm" />
                    </td>
                    <td className="py-3 px-2 text-sm text-dark-400">{task.due}</td>
                    <td className="py-3 px-2 text-sm text-dark-400">{task.assigned}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-dark-100 mb-4">Predictive Alerts</h2>
          <div className="space-y-3">
            {predictiveAlerts.map((alert, i) => (
              <div key={i} className="p-3 rounded-xl bg-dark-800/50 border border-glass-200">
                <p className="text-sm font-medium text-dark-100">{alert.component}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-2 bg-dark-700 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${alert.probability > 85 ? 'bg-danger' : alert.probability > 70 ? 'bg-warning' : 'bg-info'}`} style={{ width: `${alert.probability}%` }} />
                  </div>
                  <span className="text-xs text-dark-500">{alert.probability}%</span>
                </div>
                <div className="flex items-center justify-between mt-2 text-xs text-dark-500">
                  <span>ETA: {alert.eta}</span>
                  <StatusBadge status={alert.severity as any} size="sm" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}