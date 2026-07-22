'use client'
import { motion } from 'framer-motion'
import { ShoppingCart, DollarSign, Package, TrendingUp, Clock, Users, BarChart3, Award } from 'lucide-react'
import StatsCard from '../components/ui/StatsCard'
import StatusBadge from '../components/ui/StatusBadge'

const procStats = [
  { title: 'Total Spend', value: '$45.2M', change: 8.3, changeLabel: 'vs last quarter', icon: <DollarSign className="w-5 h-5 text-blue-400" />, color: 'blue' },
  { title: 'Active RFQs', value: '24', change: 6, changeLabel: 'open requests', icon: <ShoppingCart className="w-5 h-5 text-accent-400" />, color: 'accent' },
  { title: 'Cost Savings', value: '$3.8M', change: 12.5, changeLabel: 'YTD negotiated', icon: <TrendingUp className="w-5 h-5 text-emerald-400" />, color: 'emerald' },
  { title: 'Supplier Score', value: '92.4', change: 2.1, changeLabel: 'avg satisfaction', icon: <Award className="w-5 h-5 text-purple-400" />, color: 'purple' },
]

const procurementOrders = [
  { id: 'PO-2024-001', item: 'Li-ion Cells 2170', supplier: 'Li-ion Cells Corp', qty: '50,000', value: '$4.2M', status: 'delivered', eta: 'Completed' },
  { id: 'PO-2024-002', item: 'Rare Earth Magnets', supplier: 'Rare Earth Materials', qty: '12,000', value: '$2.8M', status: 'in-transit', eta: 'Jan 18' },
  { id: 'PO-2024-003', item: 'Semiconductor Chips', supplier: 'Semiconductor Fab', qty: '25,000', value: '$8.5M', status: 'processing', eta: 'Feb 15' },
  { id: 'PO-2024-004', item: 'Aluminum Chassis', supplier: 'Aluminum Extrusions', qty: '8,000', value: '$1.5M', status: 'pending', eta: 'Mar 01' },
  { id: 'PO-2024-005', item: 'Copper Windings', supplier: 'Copper Winding', qty: '30,000m', value: '$0.9M', status: 'delivered', eta: 'Completed' },
]

const spendCategories = [
  { category: 'Battery Materials', amount: 18.5, percentage: 41, trend: 'up' },
  { category: 'Electronics', amount: 10.2, percentage: 23, trend: 'up' },
  { category: 'Mechanical Parts', amount: 7.8, percentage: 17, trend: 'stable' },
  { category: 'Logistics', amount: 5.4, percentage: 12, trend: 'down' },
  { category: 'Services', amount: 3.3, percentage: 7, trend: 'stable' },
]

export default function ProcurementDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="dashboard-header">Procurement Dashboard</h1>
          <p className="text-dark-400 mt-1">Strategic procurement, spend analysis & vendor management</p>
        </div>
        <button className="btn-primary text-sm">New Purchase Order</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {procStats.map((stat, i) => (
          <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <StatsCard {...stat} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-dark-100">Purchase Orders</h2>
            <button className="btn-ghost text-sm">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-dark-500 uppercase tracking-wider">
                  <th className="text-left py-3 px-2">PO Number</th>
                  <th className="text-left py-3 px-2">Item</th>
                  <th className="text-left py-3 px-2">Supplier</th>
                  <th className="text-left py-3 px-2">Quantity</th>
                  <th className="text-left py-3 px-2">Value</th>
                  <th className="text-left py-3 px-2">Status</th>
                  <th className="text-left py-3 px-2">ETA</th>
                </tr>
              </thead>
              <tbody>
                {procurementOrders.map((po) => (
                  <tr key={po.id} className="border-t border-glass-200 hover:bg-glass-100 transition-colors">
                    <td className="py-3 px-2 text-sm font-medium text-dark-100">{po.id}</td>
                    <td className="py-3 px-2 text-sm text-dark-400">{po.item}</td>
                    <td className="py-3 px-2 text-sm text-dark-400">{po.supplier}</td>
                    <td className="py-3 px-2 text-sm text-dark-400">{po.qty}</td>
                    <td className="py-3 px-2 text-sm text-dark-400">{po.value}</td>
                    <td className="py-3 px-2">
                      <StatusBadge status={po.status === 'delivered' ? 'success' : po.status === 'in-transit' ? 'info' : po.status === 'processing' ? 'warning' : 'neutral'} label={po.status} size="sm" />
                    </td>
                    <td className="py-3 px-2 text-sm text-dark-400">{po.eta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-dark-100 mb-6">Spend by Category</h2>
          <div className="space-y-4">
            {spendCategories.map((cat) => (
              <div key={cat.category}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-dark-400">{cat.category}</span>
                  <span className="text-dark-100 font-medium">${cat.amount}M</span>
                </div>
                <div className="w-full h-2.5 bg-dark-700 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${
                    cat.trend === 'up' ? 'bg-primary-500' : cat.trend === 'down' ? 'bg-accent-500' : 'bg-dark-500'
                  }`} style={{ width: `${cat.percentage}%` }} />
                </div>
                <div className="flex justify-between text-xs mt-0.5">
                  <span className="text-dark-500">{cat.percentage}% of total</span>
                  <span className={cat.trend === 'up' ? 'text-primary-400' : cat.trend === 'down' ? 'text-accent-400' : 'text-dark-400'}>
                    {cat.trend === 'up' ? '↑ Increasing' : cat.trend === 'down' ? '↓ Decreasing' : '→ Stable'}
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