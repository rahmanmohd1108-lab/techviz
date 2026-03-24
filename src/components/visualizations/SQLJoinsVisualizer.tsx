'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { RotateCcw } from 'lucide-react'

interface SQLJoinsVisualizerProps {
  autoRun?: boolean
  className?: string
}

export function SQLJoinsVisualizer({ autoRun = true, className }: SQLJoinsVisualizerProps) {
  const [activeJoin, setActiveJoin] = useState('inner')
  const [animating, setAnimating] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)

  const joins = {
    inner: {
      label: 'INNER JOIN',
      description: 'Returns records that have matching values in both tables',
      color: '#10b981',
      sql: 'SELECT * FROM A INNER JOIN B ON A.id = B.a_id'
    },
    left: {
      label: 'LEFT JOIN',
      description: 'Returns all records from the left table and matched records from the right',
      color: '#3b82f6',
      sql: 'SELECT * FROM A LEFT JOIN B ON A.id = B.a_id'
    },
    right: {
      label: 'RIGHT JOIN',
      description: 'Returns all records from the right table and matched records from the left',
      color: '#8b5cf6',
      sql: 'SELECT * FROM A RIGHT JOIN B ON A.id = B.a_id'
    },
    full: {
      label: 'FULL JOIN',
      description: 'Returns all records when there is a match in either left or right table',
      color: '#f59e0b',
      sql: 'SELECT * FROM A FULL JOIN B ON A.id = B.a_id'
    },
    cross: {
      label: 'CROSS JOIN',
      description: 'Returns the Cartesian product of both tables',
      color: '#ef4444',
      sql: 'SELECT * FROM A CROSS JOIN B'
    }
  }

  const animateJoins = useCallback(async () => {
    const joinTypes = ['inner', 'left', 'right', 'full', 'cross']
    for (const type of joinTypes) {
      setAnimating(true)
      await new Promise(r => setTimeout(r, 400))
      setActiveJoin(type)
      setAnimating(false)
      await new Promise(r => setTimeout(r, 800))
    }
  }, [])

  useEffect(() => {
    if (!autoRun) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRunRef.current) {
            hasAutoRunRef.current = true
            setTimeout(() => animateJoins(), 500)
          }
        })
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [autoRun, animateJoins])

  const currentJoin = joins[activeJoin as keyof typeof joins]

  const renderVenn = () => {
    const leftCenter = { x: 70, y: 60 }
    const rightCenter = { x: 110, y: 60 }
    const radius = 30

    switch (activeJoin) {
      case 'inner':
        return (
          <>
            <ellipse cx={leftCenter.x} cy={leftCenter.y} rx={radius} ry={radius} fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" opacity="0.5" />
            <ellipse cx={rightCenter.x} cy={rightCenter.y} rx={radius} ry={radius} fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" opacity="0.5" />
            <clipPath id="innerClip">
              <ellipse cx={leftCenter.x} cy={leftCenter.y} rx={radius} ry={radius} />
            </clipPath>
            <motion.ellipse
              cx={rightCenter.x}
              cy={rightCenter.y}
              rx={radius}
              ry={radius}
              fill={currentJoin.color}
              clipPath="url(#innerClip)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
          </>
        )
      case 'left':
        return (
          <>
            <motion.ellipse
              cx={leftCenter.x}
              cy={leftCenter.y}
              rx={radius}
              ry={radius}
              fill={currentJoin.color}
              stroke="#94a3b8"
              strokeWidth="2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
            <ellipse cx={rightCenter.x} cy={rightCenter.y} rx={radius} ry={radius} fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" opacity="0.5" />
          </>
        )
      case 'right':
        return (
          <>
            <ellipse cx={leftCenter.x} cy={leftCenter.y} rx={radius} ry={radius} fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" opacity="0.5" />
            <motion.ellipse
              cx={rightCenter.x}
              cy={rightCenter.y}
              rx={radius}
              ry={radius}
              fill={currentJoin.color}
              stroke="#94a3b8"
              strokeWidth="2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
          </>
        )
      case 'full':
        return (
          <>
            <motion.ellipse
              cx={leftCenter.x}
              cy={leftCenter.y}
              rx={radius}
              ry={radius}
              fill={currentJoin.color}
              stroke="#94a3b8"
              strokeWidth="2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
            <motion.ellipse
              cx={rightCenter.x}
              cy={rightCenter.y}
              rx={radius}
              ry={radius}
              fill={currentJoin.color}
              stroke="#94a3b8"
              strokeWidth="2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
          </>
        )
      case 'cross':
        return (
          <>
            <motion.ellipse
              cx={leftCenter.x}
              cy={leftCenter.y}
              rx={radius}
              ry={radius}
              fill={currentJoin.color}
              stroke="#94a3b8"
              strokeWidth="2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
            <motion.ellipse
              cx={rightCenter.x}
              cy={rightCenter.y}
              rx={radius}
              ry={radius}
              fill={currentJoin.color}
              stroke="#94a3b8"
              strokeWidth="2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
            <text x="90" y="35" className="text-xs fill-slate-500 font-bold">×</text>
          </>
        )
      default:
        return null
    }
  }

  const reset = () => {
    setActiveJoin('inner')
    hasAutoRunRef.current = false
  }

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">SQL Joins Visualized</h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>

      <div className="flex flex-wrap gap-1">
        {Object.entries(joins).map(([key, { label }]) => (
          <Button
            key={key}
            onClick={() => setActiveJoin(key)}
            size="sm"
            variant={activeJoin === key ? 'default' : 'outline'}
            className="h-7 text-xs"
          >
            {label}
          </Button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <div className="w-40 h-28 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
          <svg viewBox="0 0 180 120" className="w-full h-full">
            {renderVenn()}
            <text x="50" y="105" className="text-[10px] fill-slate-500">Table A</text>
            <text x="120" y="105" className="text-[10px] fill-slate-500">Table B</text>
          </svg>
        </div>

        <div className="flex-1">
          <div className="font-semibold text-sm" style={{ color: currentJoin.color }}>
            {currentJoin.label}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {currentJoin.description}
          </p>
        </div>
      </div>

      <div className="bg-slate-900 rounded p-2">
        <code className="text-[10px] text-emerald-400">{currentJoin.sql}</code>
      </div>
    </div>
  )
}
