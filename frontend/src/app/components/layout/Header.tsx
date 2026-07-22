'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Bell, Search, Settings, User, LogOut, 
  ChevronDown, Sun, Moon, Maximize2, Minimize2 
} from 'lucide-react'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [notifications] = useState([
    { id: 1, title: 'Battery Alert', message: 'Battery B-2042 showing abnormal degradation', type: 'warning', time: '2m ago' },
    { id: 2, title: 'Fleet Update', message: 'Fleet EV-042 completed route ahead of schedule', type: 'success', time: '15m ago' },
    { id: 3, title: 'Carbon Report', message: 'Monthly carbon report ready for review', type: 'info', time: '1h ago' },
    { id: 4, title: 'Maintenance Due', message: 'Scheduled maintenance for 3 vehicles overdue', type: 'danger', time: '2h ago' },
  ])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  const getNotificationColor = (type: string) => {
    switch(type) {
      case 'warning': return 'border-l-warning'
      case 'success': return 'border-l-accent-500'
      case 'info': return 'border-l-info'
      case 'danger': return 'border-l-danger'
      default: return 'border-l-dark-500'
    }
  }

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${
      scrolled ? 'bg-dark-950/80 backdrop-blur-xl border-b border-glass-200' : ''
    }`}>
      <div className="flex items-center justify-between px-6 py-4">
        {/* Search */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
            <input
              type="text"
              placeholder="Search dashboards, assets, reports..."
              className="input-field pl-10"
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Fullscreen Toggle */}
          <button
            onClick={toggleFullscreen}
            className="btn-ghost p-2"
            title="Toggle fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="btn-ghost p-2 relative"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full" />
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-80 glass-card p-2"
                >
                  <div className="flex items-center justify-between px-3 py-2 border-b border-glass-200">
                    <h3 className="text-sm font-semibold text-dark-100">Notifications</h3>
                    <button className="text-xs text-primary-400 hover:text-primary-300">Mark all read</button>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`px-3 py-3 border-l-2 ${getNotificationColor(notif.type)} hover:bg-glass-100 cursor-pointer transition-colors`}
                      >
                        <p className="text-sm font-medium text-dark-100">{notif.title}</p>
                        <p className="text-xs text-dark-400 mt-0.5">{notif.message}</p>
                        <p className="text-xs text-dark-500 mt-1">{notif.time}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center gap-2 btn-ghost py-1.5"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-sm font-medium text-dark-100">Admin User</p>
                <p className="text-xs text-dark-400">Operations Manager</p>
              </div>
              <ChevronDown className="w-4 h-4 text-dark-400" />
            </button>

            <AnimatePresence>
              {showProfile && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-56 glass-card p-2"
                >
                  <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-glass-100 text-dark-400 hover:text-dark-100 transition-colors">
                    <Settings className="w-4 h-4" />
                    <span className="text-sm">Settings</span>
                  </button>
                  <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-glass-100 text-dark-400 hover:text-dark-100 transition-colors">
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm">Sign Out</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  )
}