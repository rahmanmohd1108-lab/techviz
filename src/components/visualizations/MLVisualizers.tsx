'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { RotateCcw } from 'lucide-react'

// Linear Regression Visualizer
interface LinearRegressionVisualizerProps {
  autoRun?: boolean
  className?: string
}

export function LinearRegressionVisualizer({ autoRun = true, className }: LinearRegressionVisualizerProps) {
  const [lineProgress, setLineProgress] = useState(0)
  const [showLine, setShowLine] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)

  // Generate random data points
  const points = [
    { x: 20, y: 120 }, { x: 40, y: 100 }, { x: 60, y: 85 },
    { x: 80, y: 70 }, { x: 100, y: 60 }, { x: 120, y: 50 },
    { x: 140, y: 40 }, { x: 160, y: 30 }, { x: 180, y: 25 },
    { x: 200, y: 18 }, { x: 220, y: 10 }, { x: 240, y: 5 }
  ]

  const animateLine = useCallback(async () => {
    setShowLine(true)
    for (let i = 0; i <= 100; i += 2) {
      setLineProgress(i)
      await new Promise(r => setTimeout(r, 20))
    }
  }, [])

  const reset = () => {
    setShowLine(false)
    setLineProgress(0)
    hasAutoRunRef.current = false
  }

  useEffect(() => {
    if (!autoRun) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRunRef.current) {
            hasAutoRunRef.current = true
            setTimeout(() => animateLine(), 500)
          }
        })
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [autoRun, animateLine])

  // Calculate line endpoints based on progress
  const lineEndX = 20 + (220 * lineProgress / 100)
  const lineEndY = 130 - (120 * lineProgress / 100)

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">Linear Regression</h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>

      <div className="h-40 bg-slate-50 dark:bg-slate-800/50 rounded-lg p-2">
        <svg width="100%" height="100%" viewBox="0 0 260 150">
          {/* Grid */}
          {[50, 100, 150, 200].map(x => (
            <line key={x} x1={x} y1={0} x2={x} y2={140} stroke="#e2e8f0" strokeWidth="1" />
          ))}
          {[35, 70, 105, 140].map(y => (
            <line key={y} x1={0} y1={y} x2={250} y2={y} stroke="#e2e8f0" strokeWidth="1" />
          ))}

          {/* Data points */}
          {points.map((point, idx) => (
            <motion.circle
              key={idx}
              cx={point.x}
              cy={point.y}
              r={5}
              fill="#6366f1"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: idx * 0.05, duration: 0.3 }}
            />
          ))}

          {/* Regression line */}
          {showLine && (
            <motion.line
              x1={20}
              y1={130}
              x2={lineEndX}
              y2={lineEndY}
              stroke="#10b981"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: lineProgress / 100 }}
            />
          )}
        </svg>
      </div>

      <p className="text-xs text-muted-foreground">
        Fitting a line to minimize the sum of squared distances from points.
      </p>
    </div>
  )
}

// K-Means Clustering Visualizer
interface KMeansVisualizerProps {
  autoRun?: boolean
  className?: string
}

export function KMeansVisualizer({ autoRun = true, className }: KMeansVisualizerProps) {
  const [clusters, setClusters] = useState<{ points: { x: number; y: number }[]; color: string; centerX: number; centerY: number }[]>([])
  const [centroids, setCentroids] = useState<{ x: number; y: number; color: string }[]>([])
  const [iteration, setIteration] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)

  // Generate random points
  const generatePoints = useCallback(() => {
    const clusterData = [
      { color: '#10b981', centerX: 60, centerY: 50, points: [] as { x: number; y: number }[] },
      { color: '#3b82f6', centerX: 180, centerY: 45, points: [] as { x: number; y: number }[] },
      { color: '#f59e0b', centerX: 120, centerY: 110, points: [] as { x: number; y: number }[] }
    ]

    clusterData.forEach(cluster => {
      for (let i = 0; i < 8; i++) {
        cluster.points.push({
          x: cluster.centerX + (Math.random() - 0.5) * 50,
          y: cluster.centerY + (Math.random() - 0.5) * 40
        })
      }
    })

    return clusterData
  }, [])

  const runClustering = useCallback(async () => {
    const clusterData = generatePoints()
    setClusters(clusterData)

    // Initialize centroids randomly
    const initialCentroids = [
      { x: 100, y: 80, color: '#10b981' },
      { x: 140, y: 70, color: '#3b82f6' },
      { x: 80, y: 90, color: '#f59e0b' }
    ]
    setCentroids(initialCentroids)

    // Simulate iterations
    for (let i = 0; i < 3; i++) {
      await new Promise(r => setTimeout(r, 800))
      setIteration(i + 1)

      // Move centroids closer to actual cluster centers
      setCentroids(prev => prev.map((c, idx) => ({
        ...c,
        x: c.x + (clusterData[idx].centerX - c.x) * 0.4,
        y: c.y + (clusterData[idx].centerY - c.y) * 0.4
      })))
    }
  }, [generatePoints])

  const reset = () => {
    setClusters([])
    setCentroids([])
    setIteration(0)
    hasAutoRunRef.current = false
  }

  useEffect(() => {
    if (!autoRun) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRunRef.current) {
            hasAutoRunRef.current = true
            setTimeout(() => runClustering(), 500)
          }
        })
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [autoRun, runClustering])

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">K-Means Clustering</h4>
        <div className="flex items-center gap-2">
          {iteration > 0 && (
            <span className="text-xs text-muted-foreground">Iteration: {iteration}</span>
          )}
          <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
            <RotateCcw className="h-3 w-3" />
          </Button>
        </div>
      </div>

      <div className="h-40 bg-slate-50 dark:bg-slate-800/50 rounded-lg p-2">
        <svg width="100%" height="100%" viewBox="0 0 250 150">
          {/* Points by cluster */}
          {clusters.map((cluster, clusterIdx) =>
            cluster.points.map((point, idx) => (
              <motion.circle
                key={`${clusterIdx}-${idx}`}
                cx={point.x}
                cy={point.y}
                r={4}
                fill={cluster.color}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: idx * 0.02, duration: 0.2 }}
              />
            ))
          )}

          {/* Centroids */}
          {centroids.map((centroid, idx) => (
            <motion.g key={idx}>
              <motion.circle
                cx={centroid.x}
                cy={centroid.y}
                r={8}
                fill={centroid.color}
                stroke="#fff"
                strokeWidth="2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              />
              <text
                x={centroid.x}
                y={centroid.y + 3}
                textAnchor="middle"
                className="text-[8px] fill-white font-bold"
              >
                C{idx + 1}
              </text>
            </motion.g>
          ))}
        </svg>
      </div>

      <p className="text-xs text-muted-foreground">
        Grouping data points into K clusters based on similarity.
      </p>
    </div>
  )
}

// Activation Functions Visualizer
interface ActivationFunctionVisualizerProps {
  autoRun?: boolean
  className?: string
}

export function ActivationFunctionVisualizer({ autoRun = true, className }: ActivationFunctionVisualizerProps) {
  const [selectedFunc, setSelectedFunc] = useState('relu')
  const [drawProgress, setDrawProgress] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)

  const functions = {
    relu: { name: 'ReLU', formula: 'f(x) = max(0, x)', color: '#10b981' },
    sigmoid: { name: 'Sigmoid', formula: 'f(x) = 1/(1+e⁻ˣ)', color: '#3b82f6' },
    tanh: { name: 'Tanh', formula: 'f(x) = tanh(x)', color: '#8b5cf6' },
    leaky_relu: { name: 'Leaky ReLU', formula: 'f(x) = max(0.01x, x)', color: '#f59e0b' }
  }

  const getPoint = (x: number, func: string): number => {
    switch (func) {
      case 'relu': return Math.max(0, x)
      case 'sigmoid': return 1 / (1 + Math.exp(-x * 2))
      case 'tanh': return Math.tanh(x * 2)
      case 'leaky_relu': return x > 0 ? x : 0.1 * x
      default: return x
    }
  }

  const animateFunction = useCallback(async () => {
    setDrawProgress(0)
    for (let i = 0; i <= 100; i += 3) {
      setDrawProgress(i)
      await new Promise(r => setTimeout(r, 15))
    }
  }, [])

  const selectFunc = (func: string) => {
    setSelectedFunc(func)
    hasAutoRunRef.current = true
    animateFunction()
  }

  const reset = () => {
    setDrawProgress(0)
    hasAutoRunRef.current = false
  }

  useEffect(() => {
    if (!autoRun) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRunRef.current) {
            hasAutoRunRef.current = true
            setTimeout(() => animateFunction(), 500)
          }
        })
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [autoRun, animateFunction])

  const currentFunc = functions[selectedFunc as keyof typeof functions]
  const points: { x: number; y: number }[] = []
  
  for (let i = 0; i <= 100; i++) {
    const x = (i - 50) / 10 // -5 to 5
    const y = getPoint(x, selectedFunc)
    points.push({ x: 125 + x * 20, y: 75 - y * 30 })
  }

  const visiblePoints = points.slice(0, Math.floor(drawProgress + 1))

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">Activation Functions</h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>

      <div className="flex flex-wrap gap-1">
        {Object.entries(functions).map(([key, { name }]) => (
          <Button
            key={key}
            onClick={() => selectFunc(key)}
            size="sm"
            variant={selectedFunc === key ? 'default' : 'outline'}
            className="h-7 text-xs"
          >
            {name}
          </Button>
        ))}
      </div>

      <div className="h-36 bg-slate-50 dark:bg-slate-800/50 rounded-lg p-2">
        <svg width="100%" height="100%" viewBox="0 0 250 150">
          {/* Axes */}
          <line x1="25" y1="75" x2="225" y2="75" stroke="#94a3b8" strokeWidth="1" />
          <line x1="125" y1="10" x2="125" y2="140" stroke="#94a3b8" strokeWidth="1" />
          
          {/* Labels */}
          <text x="230" y="78" className="text-[8px] fill-slate-500">x</text>
          <text x="128" y="15" className="text-[8px] fill-slate-500">y</text>
          <text x="20" y="78" className="text-[8px] fill-slate-500">-5</text>
          <text x="220" y="78" className="text-[8px] fill-slate-500">5</text>

          {/* Function curve */}
          <motion.path
            d={`M ${visiblePoints.map(p => `${p.x},${p.y}`).join(' L ')}`}
            fill="none"
            stroke={currentFunc.color}
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
          />
        </svg>
      </div>

      <div className="flex items-center gap-2 text-xs">
        <div className="w-4 h-1 rounded" style={{ backgroundColor: currentFunc.color }} />
        <span className="font-medium">{currentFunc.name}:</span>
        <code className="bg-muted px-1.5 py-0.5 rounded text-[10px]">{currentFunc.formula}</code>
      </div>
    </div>
  )
}
