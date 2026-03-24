'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { RotateCcw } from 'lucide-react'

interface GraphNode {
  id: string
  x: number
  y: number
}

interface GraphEdge {
  from: string
  to: string
}

interface GraphVisualizerProps {
  algorithm?: 'bfs' | 'dfs'
  autoRun?: boolean
  className?: string
}

export function GraphVisualizer({ 
  algorithm = 'bfs', 
  autoRun = true,
  className 
}: GraphVisualizerProps) {
  const [visited, setVisited] = useState<string[]>([])
  const [current, setCurrent] = useState<string>('')
  const [path, setPath] = useState<string[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)

  const nodes: GraphNode[] = [
    { id: 'A', x: 150, y: 40 },
    { id: 'B', x: 70, y: 100 },
    { id: 'C', x: 230, y: 100 },
    { id: 'D', x: 40, y: 170 },
    { id: 'E', x: 150, y: 170 },
    { id: 'F', x: 260, y: 170 }
  ]

  const edges: GraphEdge[] = [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'D' },
    { from: 'B', to: 'E' },
    { from: 'C', to: 'E' },
    { from: 'C', to: 'F' },
    { from: 'D', to: 'E' },
    { from: 'E', to: 'F' }
  ]

  const adjacencyList: Record<string, string[]> = {
    'A': ['B', 'C'],
    'B': ['A', 'D', 'E'],
    'C': ['A', 'E', 'F'],
    'D': ['B', 'E'],
    'E': ['B', 'C', 'D', 'F'],
    'F': ['C', 'E']
  }

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const bfs = useCallback(async () => {
    const queue: string[] = ['A']
    const visitedSet = new Set<string>()

    while (queue.length > 0) {
      const node = queue.shift()!
      if (visitedSet.has(node)) continue

      visitedSet.add(node)
      setCurrent(node)
      setVisited(Array.from(visitedSet))
      await sleep(700)

      for (const neighbor of adjacencyList[node]) {
        if (!visitedSet.has(neighbor)) {
          queue.push(neighbor)
          setPath(prev => [...prev, `${node}-${neighbor}`])
        }
      }
    }

    setCurrent('')
  }, [])

  const dfs = useCallback(async () => {
    const visitedSet = new Set<string>()

    const dfsHelper = async (node: string) => {
      if (visitedSet.has(node)) return
      visitedSet.add(node)
      setCurrent(node)
      setVisited(Array.from(visitedSet))
      await sleep(700)

      for (const neighbor of adjacencyList[node]) {
        if (!visitedSet.has(neighbor)) {
          setPath(prev => [...prev, `${node}-${neighbor}`])
          await dfsHelper(neighbor)
        }
      }
    }

    await dfsHelper('A')
    setCurrent('')
  }, [])

  const startTraversal = useCallback(async () => {
    setIsRunning(true)
    setVisited([])
    setPath([])

    if (algorithm === 'bfs') {
      await bfs()
    } else {
      await dfs()
    }

    setIsRunning(false)
  }, [algorithm, bfs, dfs])

  const reset = () => {
    setVisited([])
    setCurrent('')
    setPath([])
    setIsRunning(false)
    hasAutoRunRef.current = false
  }

  // Auto-run on visibility
  useEffect(() => {
    if (!autoRun) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRunRef.current) {
            hasAutoRunRef.current = true
            setTimeout(() => startTraversal(), 500)
          }
        })
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [autoRun, startTraversal])

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">
          {algorithm === 'bfs' ? 'Breadth-First Search (BFS)' : 'Depth-First Search (DFS)'}
        </h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>
      
      <div className="h-52 relative bg-slate-50 dark:bg-slate-800/50 rounded-lg">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 210">
          {/* Edges */}
          {edges.map((edge, idx) => {
            const from = nodes.find(n => n.id === edge.from)!
            const to = nodes.find(n => n.id === edge.to)!
            const isHighlighted = path.includes(`${edge.from}-${edge.to}`) || path.includes(`${edge.to}-${edge.from}`)

            return (
              <motion.line
                key={idx}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={isHighlighted ? '#f59e0b' : '#cbd5e1'}
                strokeWidth={isHighlighted ? 3 : 2}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.3 }}
              />
            )
          })}

          {/* Nodes */}
          {nodes.map((node) => {
            const isCurrent = current === node.id
            const isVisited = visited.includes(node.id)

            return (
              <motion.g key={node.id}>
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={20}
                  fill={isCurrent ? '#f59e0b' : isVisited ? '#10b981' : '#e2e8f0'}
                  stroke={isCurrent ? '#d97706' : isVisited ? '#059669' : '#94a3b8'}
                  strokeWidth="2"
                  animate={{ scale: isCurrent ? 1.15 : 1 }}
                  transition={{ duration: 0.2 }}
                  style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                />
                <text
                  x={node.x}
                  y={node.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className={cn(
                    "text-sm font-bold fill-current",
                    isCurrent || isVisited ? "text-white" : "text-slate-700"
                  )}
                >
                  {node.id}
                </text>
              </motion.g>
            )
          })}
        </svg>
      </div>

      <div className="flex items-center gap-2">
        <Button onClick={startTraversal} size="sm" disabled={isRunning} className="h-8">
          {isRunning ? 'Running...' : 'Start'}
        </Button>
        <Button onClick={reset} size="sm" variant="outline" className="h-8">
          Reset
        </Button>
      </div>

      {visited.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 p-2 bg-muted rounded"
        >
          <span className="text-xs text-muted-foreground">Visited:</span>
          <div className="flex gap-1 flex-wrap">
            {visited.map((val, idx) => (
              <span key={idx} className="text-xs font-mono bg-emerald-500 text-white px-1.5 py-0.5 rounded">
                {val}
              </span>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
