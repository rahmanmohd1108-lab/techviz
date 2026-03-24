'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { RotateCcw, Play, Plus, Minus, Search } from 'lucide-react'

// ============= BST INSERT/DELETE VISUALIZER =============
interface BSTNode {
  value: number
  left?: BSTNode
  right?: BSTNode
}

interface BSTOpsVisualizerProps {
  autoRun?: boolean
  className?: string
}

export function BSTOperationsVisualizer({ autoRun = true, className }: BSTOpsVisualizerProps) {
  const [tree, setTree] = useState<BSTNode>({ value: 50 })
  const [highlighted, setHighlighted] = useState<number>(-1)
  const [traversalOrder, setTraversalOrder] = useState<number[]>([])
  const [insertValue, setInsertValue] = useState(30)
  const [operation, setOperation] = useState('')
  
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const insertNode = async (root: BSTNode, value: number): Promise<BSTNode> => {
    setOperation(`Inserting ${value}...`)
    setHighlighted(root.value)
    await sleep(500)
    
    if (value < root.value) {
      if (!root.left) {
        root.left = { value }
        setHighlighted(value)
        await sleep(300)
      } else {
        root.left = await insertNode(root.left, value)
      }
    } else {
      if (!root.right) {
        root.right = { value }
        setHighlighted(value)
        await sleep(300)
      } else {
        root.right = await insertNode(root.right, value)
      }
    }
    return root
  }

  const handleInsert = async () => {
    const newTree = { ...tree }
    await insertNode(newTree, insertValue)
    setTree(newTree)
    setInsertValue(Math.floor(Math.random() * 80) + 10)
    setHighlighted(-1)
    setOperation('')
  }

  const runDemo = async () => {
    let root = { value: 50 }
    setTree(root)
    
    for (const val of [30, 70, 20, 40, 60, 80]) {
      await sleep(500)
      root = await insertNode(root, val)
      setTree({ ...root })
      await sleep(300)
    }
    
    setHighlighted(-1)
    setOperation('BST Created!')
  }

  // Auto-run when component becomes visible
  useEffect(() => {
    if (!autoRun) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRunRef.current) {
            hasAutoRunRef.current = true
            setTimeout(() => runDemo(), 800)
          }
        })
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [autoRun])

  const reset = () => {
    setTree({ value: 50 })
    setHighlighted(-1)
    setTraversalOrder([])
    setOperation('')
    hasAutoRunRef.current = false
  }

  // Render tree as SVG
  const renderTree = (node?: BSTNode, x: number = 150, y: number = 30, spread: number = 60, level: number = 0): React.ReactNode => {
    if (!node) return null
    
    const elements: React.ReactNode[] = []
    
    // Draw edges first
    if (node.left) {
      const childX = x - spread
      const childY = y + 50
      elements.push(
        <motion.line
          key={`edge-left-${node.value}`}
          x1={x}
          y1={y}
          x2={childX}
          y2={childY}
          stroke="#94a3b8"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
        />
      )
      elements.push(renderTree(node.left, childX, childY, spread * 0.7, level + 1))
    }
    
    if (node.right) {
      const childX = x + spread
      const childY = y + 50
      elements.push(
        <motion.line
          key={`edge-right-${node.value}`}
          x1={x}
          y1={y}
          x2={childX}
          y2={childY}
          stroke="#94a3b8"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
        />
      )
      elements.push(renderTree(node.right, childX, childY, spread * 0.7, level + 1))
    }
    
    // Draw node
    elements.push(
      <motion.g key={`node-${node.value}`}>
        <motion.circle
          cx={x}
          cy={y}
          r={18}
          fill={highlighted === node.value ? '#f59e0b' : traversalOrder.includes(node.value) ? '#10b981' : '#6366f1'}
          stroke={highlighted === node.value ? '#d97706' : '#4f46e5'}
          strokeWidth="2"
          animate={{ scale: highlighted === node.value ? 1.15 : 1 }}
          style={{ transformOrigin: `${x}px ${y}px` }}
        />
        <text
          x={x}
          y={y}
          textAnchor="middle"
          dominantBaseline="central"
          className="text-xs font-bold fill-white"
        >
          {node.value}
        </text>
      </motion.g>
    )
    
    return elements
  }

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">BST Insert Operation</h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>
      
      <div className="h-52 bg-slate-50 dark:bg-slate-800/50 rounded-lg overflow-hidden">
        <svg width="100%" height="100%" viewBox="0 0 300 200">
          {renderTree(tree)}
        </svg>
      </div>
      
      {operation && (
        <div className="text-center text-sm text-muted-foreground">{operation}</div>
      )}
      
      <div className="flex items-center gap-2">
        <input
          type="number"
          value={insertValue}
          onChange={(e) => setInsertValue(parseInt(e.target.value) || 0)}
          className="w-16 h-8 px-2 border rounded bg-background"
        />
        <Button onClick={handleInsert} size="sm" className="h-8">
          <Plus className="h-3 w-3 mr-1" />
          Insert
        </Button>
      </div>
    </div>
  )
}

// ============= HEAP VISUALIZER =============
interface HeapVisualizerProps {
  autoRun?: boolean
  className?: string
}

export function HeapVisualizer({ autoRun = true, className }: HeapVisualizerProps) {
  const [heap, setHeap] = useState<number[]>([50, 30, 40, 10, 20, 35, 25])
  const [highlighted, setHighlighted] = useState<number>(-1)
  const [isRunning, setIsRunning] = useState(false)
  
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)
  const isRunningRef = useRef(false)

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const heapifyUp = async (arr: number[], idx: number) => {
    while (idx > 0 && isRunningRef.current) {
      const parent = Math.floor((idx - 1) / 2)
      setHighlighted(idx)
      await sleep(400)
      
      if (arr[parent] < arr[idx]) {
        setHighlighted(parent)
        await sleep(300)
        ;[arr[parent], arr[idx]] = [arr[idx], arr[parent]]
        setHeap([...arr])
        idx = parent
      } else {
        break
      }
    }
    setHighlighted(-1)
  }

  const insert = async () => {
    setIsRunning(true)
    isRunningRef.current = true
    const newVal = Math.floor(Math.random() * 50) + 50
    const newHeap = [...heap, newVal]
    setHeap(newHeap)
    await heapifyUp(newHeap, newHeap.length - 1)
    setIsRunning(false)
    isRunningRef.current = false
  }

  const runDemo = async () => {
    setIsRunning(true)
    isRunningRef.current = true
    
    for (let i = 0; i < 3; i++) {
      await sleep(500)
      await insert()
      await sleep(500)
    }
    
    setIsRunning(false)
    isRunningRef.current = false
  }

  // Auto-run when component becomes visible
  useEffect(() => {
    if (!autoRun) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRunRef.current) {
            hasAutoRunRef.current = true
            setTimeout(() => runDemo(), 800)
          }
        })
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [autoRun])

  const reset = () => {
    setHeap([50, 30, 40, 10, 20, 35, 25])
    setHighlighted(-1)
    hasAutoRunRef.current = false
  }

  // Render heap as tree
  const renderHeap = () => {
    const positions: { idx: number; x: number; y: number }[] = []
    const height = Math.ceil(Math.log2(heap.length + 1))
    
    let idx = 0
    for (let level = 0; level < height; level++) {
      const nodesInLevel = Math.pow(2, level)
      const y = 30 + level * 45
      const spread = 150 / Math.pow(2, level)
      
      for (let i = 0; i < nodesInLevel && idx < heap.length; i++) {
        const x = spread + i * spread * 2
        positions.push({ idx, x, y })
        idx++
      }
    }
    
    return (
      <svg width="100%" height="100%" viewBox="0 0 300 180">
        {/* Edges */}
        {positions.map(({ idx, x, y }) => {
          const leftIdx = 2 * idx + 1
          const rightIdx = 2 * idx + 2
          const left = positions.find(p => p.idx === leftIdx)
          const right = positions.find(p => p.idx === rightIdx)
          
          return (
            <g key={`edges-${idx}`}>
              {left && (
                <motion.line
                  x1={x}
                  y1={y}
                  x2={left.x}
                  y2={left.y}
                  stroke="#94a3b8"
                  strokeWidth="2"
                />
              )}
              {right && (
                <motion.line
                  x1={x}
                  y1={y}
                  x2={right.x}
                  y2={right.y}
                  stroke="#94a3b8"
                  strokeWidth="2"
                />
              )}
            </g>
          )
        })}
        
        {/* Nodes */}
        {positions.map(({ idx, x, y }) => (
          <motion.g key={`node-${idx}`}>
            <motion.circle
              cx={x}
              cy={y}
              r={16}
              fill={highlighted === idx ? '#f59e0b' : '#6366f1'}
              stroke={highlighted === idx ? '#d97706' : '#4f46e5'}
              strokeWidth="2"
              animate={{ scale: highlighted === idx ? 1.15 : 1 }}
              style={{ transformOrigin: `${x}px ${y}px` }}
            />
            <text
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
              className="text-[10px] font-bold fill-white"
            >
              {heap[idx]}
            </text>
          </motion.g>
        ))}
      </svg>
    )
  }

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">Max Heap</h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>
      
      <div className="h-48 bg-slate-50 dark:bg-slate-800/50 rounded-lg overflow-hidden">
        {renderHeap()}
      </div>
      
      <div className="flex items-center gap-2">
        <Button onClick={insert} size="sm" disabled={isRunning} className="h-8">
          <Plus className="h-3 w-3 mr-1" />
          Insert
        </Button>
      </div>
    </div>
  )
}

// ============= DIJKSTRA VISUALIZER =============
interface DijkstraVisualizerProps {
  autoRun?: boolean
  className?: string
}

export function DijkstraVisualizer({ autoRun = true, className }: DijkstraVisualizerProps) {
  const [distances, setDistances] = useState<Record<string, number>>({})
  const [visited, setVisited] = useState<string[]>([])
  const [current, setCurrent] = useState<string>('')
  const [isRunning, setIsRunning] = useState(false)
  
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)
  const isRunningRef = useRef(false)

  const nodes = [
    { id: 'A', x: 50, y: 60 },
    { id: 'B', x: 130, y: 30 },
    { id: 'C', x: 130, y: 90 },
    { id: 'D', x: 210, y: 60 },
    { id: 'E', x: 270, y: 60 }
  ]

  const edges = [
    { from: 'A', to: 'B', weight: 4 },
    { from: 'A', to: 'C', weight: 2 },
    { from: 'B', to: 'C', weight: 1 },
    { from: 'B', to: 'D', weight: 5 },
    { from: 'C', to: 'D', weight: 8 },
    { from: 'C', to: 'E', weight: 10 },
    { from: 'D', to: 'E', weight: 2 }
  ]

  const adjacencyList: Record<string, { node: string; weight: number }[]> = {
    'A': [{ node: 'B', weight: 4 }, { node: 'C', weight: 2 }],
    'B': [{ node: 'A', weight: 4 }, { node: 'C', weight: 1 }, { node: 'D', weight: 5 }],
    'C': [{ node: 'A', weight: 2 }, { node: 'B', weight: 1 }, { node: 'D', weight: 8 }, { node: 'E', weight: 10 }],
    'D': [{ node: 'B', weight: 5 }, { node: 'C', weight: 8 }, { node: 'E', weight: 2 }],
    'E': [{ node: 'C', weight: 10 }, { node: 'D', weight: 2 }]
  }

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const runDijkstra = async () => {
    setIsRunning(true)
    isRunningRef.current = true
    setVisited([])
    setDistances({})
    
    const dist: Record<string, number> = {}
    const visitedSet = new Set<string>()
    
    // Initialize distances
    nodes.forEach(n => dist[n.id] = Infinity)
    dist['A'] = 0
    setDistances({ ...dist })
    
    while (visitedSet.size < nodes.length && isRunningRef.current) {
      // Find minimum unvisited node
      let minNode = ''
      let minDist = Infinity
      for (const node of nodes) {
        if (!visitedSet.has(node.id) && dist[node.id] < minDist) {
          minDist = dist[node.id]
          minNode = node.id
        }
      }
      
      if (minNode === '') break
      
      setCurrent(minNode)
      visitedSet.add(minNode)
      setVisited(Array.from(visitedSet))
      await sleep(600)
      
      // Update neighbors
      for (const { node, weight } of adjacencyList[minNode] || []) {
        if (!visitedSet.has(node)) {
          const newDist = dist[minNode] + weight
          if (newDist < dist[node]) {
            dist[node] = newDist
            setDistances({ ...dist })
            await sleep(300)
          }
        }
      }
    }
    
    setCurrent('')
    setIsRunning(false)
    isRunningRef.current = false
  }

  // Auto-run when component becomes visible
  useEffect(() => {
    if (!autoRun) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRunRef.current) {
            hasAutoRunRef.current = true
            setTimeout(() => runDijkstra(), 800)
          }
        })
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [autoRun])

  const reset = () => {
    setDistances({})
    setVisited([])
    setCurrent('')
    setIsRunning(false)
    isRunningRef.current = false
    hasAutoRunRef.current = false
  }

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">Dijkstra's Algorithm</h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>
      
      <div className="h-48 relative bg-slate-50 dark:bg-slate-800/50 rounded-lg">
        <svg width="100%" height="100%" viewBox="0 0 320 120">
          {/* Edges */}
          {edges.map((edge, idx) => {
            const from = nodes.find(n => n.id === edge.from)!
            const to = nodes.find(n => n.id === edge.to)!
            return (
              <g key={idx}>
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="#cbd5e1"
                  strokeWidth="2"
                />
                <text
                  x={(from.x + to.x) / 2}
                  y={(from.y + to.y) / 2 - 5}
                  className="text-[9px] fill-slate-500"
                >
                  {edge.weight}
                </text>
              </g>
            )
          })}
          
          {/* Nodes */}
          {nodes.map((node) => {
            const isVisited = visited.includes(node.id)
            const isCurrent = current === node.id
            
            return (
              <g key={node.id}>
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={18}
                  fill={isCurrent ? '#f59e0b' : isVisited ? '#10b981' : '#e2e8f0'}
                  stroke={isCurrent ? '#d97706' : isVisited ? '#059669' : '#94a3b8'}
                  strokeWidth="2"
                  animate={{ scale: isCurrent ? 1.15 : 1 }}
                  style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                />
                <text
                  x={node.x}
                  y={node.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className={cn(
                    "text-sm font-bold",
                    isCurrent || isVisited ? "fill-white" : "fill-slate-700"
                  )}
                >
                  {node.id}
                </text>
                <text
                  x={node.x}
                  y={node.y + 25}
                  textAnchor="middle"
                  className="text-[9px] fill-slate-500"
                >
                  d={distances[node.id] !== undefined ? (distances[node.id] === Infinity ? '∞' : distances[node.id]) : '∞'}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
      
      <Button onClick={runDijkstra} size="sm" disabled={isRunning} className="h-8">
        <Play className="h-3 w-3 mr-1" />
        {isRunning ? 'Running...' : 'Run Dijkstra'}
      </Button>
    </div>
  )
}

// ============= TOPOLOGICAL SORT VISUALIZER =============
interface TopoSortVisualizerProps {
  autoRun?: boolean
  className?: string
}

export function TopoSortVisualizer({ autoRun = true, className }: TopoSortVisualizerProps) {
  const [visited, setVisited] = useState<string[]>([])
  const [current, setCurrent] = useState<string>('')
  const [result, setResult] = useState<string[]>([])
  const [isRunning, setIsRunning] = useState(false)
  
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)
  const isRunningRef = useRef(false)

  const nodes = [
    { id: 'A', x: 50, y: 40 },
    { id: 'B', x: 130, y: 30 },
    { id: 'C', x: 130, y: 70 },
    { id: 'D', x: 210, y: 40 },
    { id: 'E', x: 270, y: 50 }
  ]

  const edges = [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'D' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'E' }
  ]

  const adjacencyList: Record<string, string[]> = {
    'A': ['B', 'C'],
    'B': ['D'],
    'C': ['D'],
    'D': ['E'],
    'E': []
  }

  const inDegree: Record<string, number> = { 'A': 0, 'B': 1, 'C': 1, 'D': 2, 'E': 1 }

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const runTopoSort = async () => {
    setIsRunning(true)
    isRunningRef.current = true
    setVisited([])
    setResult([])
    
    const inDeg = { ...inDegree }
    const queue: string[] = []
    
    // Find all nodes with no incoming edges
    for (const [node, deg] of Object.entries(inDeg)) {
      if (deg === 0) {
        queue.push(node)
      }
    }
    
    while (queue.length > 0 && isRunningRef.current) {
      const node = queue.shift()!
      setCurrent(node)
      setVisited(prev => [...prev, node])
      await sleep(600)
      
      // Update in-degrees
      for (const neighbor of adjacencyList[node] || []) {
        inDeg[neighbor]--
        if (inDeg[neighbor] === 0) {
          queue.push(neighbor)
        }
      }
      
      setResult(prev => [...prev, node])
    }
    
    setCurrent('')
    setIsRunning(false)
    isRunningRef.current = false
  }

  // Auto-run when component becomes visible
  useEffect(() => {
    if (!autoRun) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRunRef.current) {
            hasAutoRunRef.current = true
            setTimeout(() => runTopoSort(), 800)
          }
        })
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [autoRun])

  const reset = () => {
    setVisited([])
    setCurrent('')
    setResult([])
    setIsRunning(false)
    isRunningRef.current = false
    hasAutoRunRef.current = false
  }

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">Topological Sort</h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>
      
      <div className="h-40 relative bg-slate-50 dark:bg-slate-800/50 rounded-lg">
        <svg width="100%" height="100%" viewBox="0 0 320 100">
          {/* Edges with arrows */}
          {edges.map((edge, idx) => {
            const from = nodes.find(n => n.id === edge.from)!
            const to = nodes.find(n => n.id === edge.to)!
            const isActive = visited.includes(edge.from) && result.includes(edge.to)
            
            return (
              <motion.line
                key={idx}
                x1={from.x + 15}
                y1={from.y}
                x2={to.x - 15}
                y2={to.y}
                stroke={isActive ? '#10b981' : '#cbd5e1'}
                strokeWidth="2"
                markerEnd="url(#arrow)"
              />
            )
          })}
          
          {/* Arrow marker */}
          <defs>
            <marker id="arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#cbd5e1" />
            </marker>
          </defs>
          
          {/* Nodes */}
          {nodes.map((node) => {
            const isVisited = visited.includes(node.id)
            const isCurrent = current === node.id
            
            return (
              <g key={node.id}>
                <motion.circle
                  cx={node.x}
                  y={node.y}
                  r={16}
                  fill={isCurrent ? '#f59e0b' : isVisited ? '#10b981' : '#e2e8f0'}
                  stroke={isCurrent ? '#d97706' : isVisited ? '#059669' : '#94a3b8'}
                  strokeWidth="2"
                  animate={{ scale: isCurrent ? 1.15 : 1 }}
                  style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                />
                <text
                  x={node.x}
                  y={node.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className={cn(
                    "text-xs font-bold",
                    isCurrent || isVisited ? "fill-white" : "fill-slate-700"
                  )}
                >
                  {node.id}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
      
      <div className="flex items-center gap-2 flex-wrap">
        <Button onClick={runTopoSort} size="sm" disabled={isRunning} className="h-8">
          <Play className="h-3 w-3 mr-1" />
          {isRunning ? 'Running...' : 'Run'}
        </Button>
        
        {result.length > 0 && (
          <div className="flex items-center gap-1 text-xs">
            <span className="text-muted-foreground">Order:</span>
            {result.map((n, idx) => (
              <span key={n} className="bg-emerald-500 text-white px-1.5 py-0.5 rounded">
                {n}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
