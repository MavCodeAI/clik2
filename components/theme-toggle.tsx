'use client'

import { Moon, Sun, Monitor } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '@/lib/theme-provider'
import { cn } from '@/lib/utils'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark')
    } else if (theme === 'dark') {
      setTheme('system')
    } else {
      setTheme('light')
    }
  }

  const getIcon = () => {
    switch (theme) {
      case 'light':
        return <Sun className="h-4 w-4 text-yellow-500" />
      case 'dark':
        return <Moon className="h-4 w-4 text-blue-400" />
      case 'system':
        return <Monitor className="h-4 w-4 text-gray-400" />
      default:
        return <Sun className="h-4 w-4 text-yellow-500" />
    }
  }

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "relative inline-flex items-center justify-center",
        "h-10 w-10 rounded-sm border transition-all duration-300",
        "bg-neutral-800 dark:bg-neutral-700 light:bg-gray-100",
        "border-neutral-700 dark:border-neutral-600 light:border-gray-300",
        "text-neutral-200 dark:text-neutral-100 light:text-gray-900",
        "hover:bg-neutral-700 dark:hover:bg-neutral-600 light:hover:bg-gray-200",
        "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
        "focus:ring-offset-neutral-950 dark:focus:ring-offset-neutral-900 light:focus:ring-offset-white"
      )}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light'} theme`}
    >
      <div className="relative h-4 w-4 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={theme}
            initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
            transition={{
              duration: 0.2,
              ease: [0.4, 0.0, 0.2, 1],
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {getIcon()}
          </motion.div>
        </AnimatePresence>
      </div>
    </button>
  )
}
