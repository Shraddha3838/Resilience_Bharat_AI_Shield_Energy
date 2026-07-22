'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  LayoutDashboard, Battery, Truck, GitBranch, Factory, 
  Leaf, Wrench, ShoppingCart, Cpu, Beaker, ChevronLeft,
  ChevronRight, BrainCircuit, Globe
} from 'lucide-react'

const navItems = [
  { href: '/', icon: LayoutDashboard, label: 'Executive Dashboard', color: 'text-primary-400' },
  { href: '/fleet', icon: Truck, label: 'Fleet Dashboard', color: 'text-blue-400' },
  { href: '/battery', icon: Battery, label: 'Battery Dashboard', color: 'text-accent-400' },
  { href: '/carbon', icon: Leaf, label: 'Carbon Dashboard', color: 'text-emerald-400' },
  { href: '/manufacturing', icon: Factory, label: 'Manufacturing Dashboard', color: 'text-amber-400' },
  { href: '/supply-chain', icon: GitBranch, label: 'Supplier Dashboard', color: 'text-purple-400' },
  { href: '/maintenance', icon: Wrench, label: 'Maintenance Dashboard', color: 'text-rose-400' },
  { href: '/procurement', icon: ShoppingCart, label: 'Procurement Dashboard', color: 'text-cyan-400' },
  { href: '/digital-twin', icon: Cpu, label: 'Digital Twin', color: 'text-violet-400' },
  { href: '/simulator', icon: Beaker, label: 'Scenario Simulator', color: 'text-pink-400' },
  { href: '/agents', icon: BrainCircuit, label: 'AI Agents', color: 'text-orange-400' },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  return (
    <motion.aside 
      animate={{ width: collapsed ? 80 : 280 }}
      className="h-screen bg-dark-900/80 backdrop-blur-xl border-r border-glass-200 flex flex-col"
    >
      <div className="p-6 flex items-center gap-3 border-b border-glass-200">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
          <Battery className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <div>
            <h1 className="text-lg font-bold gradient-text">EVIntel AI</h1>
            <p className="text-xs text-dark-400">Enterprise Platform v2.0</p>
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-1 hide-scrollbar">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-item group ${isActive ? 'active' : ''}`}
            >
              <Icon className={`w-5 h-5 ${isActive ? item.color : ''}`} />
              {!collapsed && (
                <span className="text-sm">{item.label}</span>
              )}
              {isActive && !collapsed && (
                <motion.div
                  layoutId="activeTab"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-400"
                />
              )}
            </Link>
          )
        })}
      </nav>

      <div className="p-3 border-t border-glass-200">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="nav-item w-full justify-center"
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>
    </motion.aside>
  )
}