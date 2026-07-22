'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Truck, Route, Zap, Clock, MapPin, Gauge, Users, Fuel } from 'lucide-react'
import StatsCard from '../components/ui/StatsCard'
import StatusBadge from '../components/ui/StatusBadge'

const fleetStats = [
  { title: 'Total Vehicles', value: '128', change: 4, changeLabel: 'added this month', icon: <Truck className="w-5 h-5 text-blue-400" />, color: 'blue' },
  { title: 'Fleet Efficiency', value: '94.2%', change: 2.1, changeLabel: 'vs last month', icon: <Gauge className="w-5 h-5 text-accent-400" />, color: 'accent' },
  { title: 'Active Routes', value: '42', change: 8, changeLabel: 'optimized today', icon: <Route className="w-5 h-5 text-purple-400" />, color: 'purple' },
  { title: 'Total Mileage', value: '284,721', change: 12.3, changeLabel: 'km this week', icon: <MapPin className="w-5 h-5 text-amber-400" />, color: 'amber' },
]

const vehicles = [
  { id: 'EV-042', type: 'Class 8 Truck', status: 'active', driver: 'James Wilson', route: 'SH-01 → WH-03', battery: 87, efficiency: 96, nextService: '15 days' },
  { id: 'EV-043', type: 'Delivery Van', status: 'active', driver: 'Sarah Chen', route: 'WH-03 → RT-12', battery: 72, efficiency: 91, nextService: '8 days' },
  { id: 'EV-044', type: 'Class 6 Truck', status: 'charging', driver: 'Mike Brown', route: 'Depot A', battery: 34, efficiency: 88, nextService: '22 days' },
  { id: 'EV-045', type: 'Delivery Van', status: 'maintenance', driver: 'N/A', route: 'Workshop', battery: 0, efficiency: 0, nextService: 'Overdue' },
  { id: 'EV-046', type: 'Class 8 Truck', status: 'active', driver: 'Lisa Park', route: 'WH-01 → RT-08', battery: 91, efficiency: 97, nextService: '30 days' },
  { id: 'EV-047', type: 'Light Truck', status: 'idle', driver: 'Tom Harris', route: 'Depot B', battery: 65, efficiency: 85, nextService: '12 days' },
]

const routeOptimizations = [
  { route: 'SH-01 → WH-03', saved: '18 min', efficiency: '+12%', co2: '-8.2 kg' },
  { route: 'WH-03 → RT-12', saved: '12 min', efficiency: '+9%', co2: '-5.4 kg' },
  { route: 'WH-01 → RT-08', saved: '24 min', efficiency: '+15%', co2: '-11.3 kg' },
]

export default function FleetDashboard() {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'vehicles' | 'routes'>('overview')

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="dashboard-header">Fleet Dashboard</h1>
          <p className="text-dark-400 mt-1">EV fleet optimization, routing & performance monitoring</p>
        </div>
        <div className="flex items-center gap-2 bg-dark-800 rounded-xl p-1">
          {(['overview', 'vehicles', 'routes'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedTab === tab ? 'bg-primary-500/20 text-primary-400' : 'text-dark-400 hover:text-dark-200'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {fleetStats.map((stat, i) => (
          <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <StatsCard {...stat} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-dark-100">Fleet Vehicles</h2>
            <button className="btn-primary text-sm">Add Vehicle</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-dark-500 uppercase tracking-wider">
                  <th className="text-left py-3 px-2">Vehicle</th>
                  <th className="text-left py-3 px-2">Type</th>
                  <th className="text-left py-3 px-2">Status</th>
                  <th className="text-left py-3 px-2">Driver</th>
                  <th className="text-left py-3 px-2">Battery</th>
                  <th className="text-left py-3 px-2">Efficiency</th>
                  <th className="text-left py-3 px-2">Service</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((v) => (
                  <tr key={v.id} className="border-t border-glass-200 hover:bg-glass-100 transition-colors">
                    <td className="py-3 px-2 text-sm font-medium text-dark-100">{v.id}</td>
                    <td className="py-3 px-2 text-sm text-dark-400">{v.type}</td>
                    <td className="py-3 px-2">
                      <StatusBadge status={v.status === 'active' ? 'success' : v.status === 'charging' ? 'info' : v.status === 'maintenance' ? 'danger' : 'warning'} label={v.status} size="sm" />
                    </td>
                    <td className="py-3 px-2 text-sm text-dark-400">{v.driver}</td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-dark-700 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${v.battery > 70 ? 'bg-accent-500' : v.battery > 30 ? 'bg-warning' : 'bg-danger'}`} style={{ width: `${v.battery}%` }} />
                        </div>
                        <span className="text-xs text-dark-400">{v.battery}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-sm text-dark-400">{v.efficiency}%</td>
                    <td className="py-3 px-2 text-sm text-dark-400">{v.nextService}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold text-dark-100 mb-4">Route Optimizations</h2>
            <div className="space-y-3">
              {routeOptimizations.map((route, i) => (
                <div key={i} className="p-3 rounded-xl bg-dark-800/50 border border-glass-200">
                  <p className="text-sm font-medium text-dark-100">{route.route}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-dark-400">
                    <span>⏱ {route.saved} saved</span>
                    <span>📈 {route.efficiency}</span>
                    <span>🌱 {route.co2}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold text-dark-100 mb-4">Fleet Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-dark-400">Active</span>
                <span className="text-accent-400 font-medium">42</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-dark-400">Charging</span>
                <span className="text-info font-medium">8</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-dark-400">Idle</span>
                <span className="text-warning font-medium">6</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-dark-400">Maintenance</span>
                <span className="text-danger font-medium">3</span>
              </div>
              <div className="pt-3 border-t border-glass-200 flex justify-between text-sm font-medium">
                <span className="text-dark-100">Total</span>
                <span className="text-dark-100">59</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}