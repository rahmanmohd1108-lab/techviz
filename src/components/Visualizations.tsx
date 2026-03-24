'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react'

// Helper function to generate initial array
const createRandomArray = () => Array.from({ length: 20 }, () => Math.floor(Math.random() * 100) + 5)

// Sorting Visualization Component
interface SortingVisualizerProps {
  algorithm?: 'bubble' | 'quick' | 'merge' | 'selection' | 'insertion' | 'heap'
  className?: string
}

export function SortingVisualizer({ algorithm = 'bubble', className }: SortingVisualizerProps) {
  const [array, setArray] = useState<number[]>(createRandomArray)
  const [comparing, setComparing] = useState<number[]>([])
  const [sorted, setSorted] = useState<number[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [speed, setSpeed] = useState(50)
  const [step, setStep] = useState(0)
  const [swapped, setSwapped] = useState<number[]>([])

  const generateArray = useCallback(() => {
    const newArray = createRandomArray()
    setArray(newArray)
    setComparing([])
    setSorted([])
    setSwapped([])
    setStep(0)
    setIsRunning(false)
  }, [])

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const bubbleSort = async () => {
    const arr = [...array]
    const sortedIndices: number[] = []
    
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (!isRunning) return
        setComparing([j, j + 1])
        await sleep(101 - speed)
        
        if (arr[j] > arr[j + 1]) {
          setSwapped([j, j + 1])
          await sleep(50)
          ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
          setArray([...arr])
          setSwapped([])
        }
        setStep(prev => prev + 1)
      }
      sortedIndices.unshift(arr.length - i - 1)
      setSorted([...sortedIndices])
    }
    setSorted(arr.map((_, i) => i))
    setIsRunning(false)
  }

  const selectionSort = async () => {
    const arr = [...array]
    const sortedIndices: number[] = []
    
    for (let i = 0; i < arr.length; i++) {
      let minIdx = i
      for (let j = i + 1; j < arr.length; j++) {
        if (!isRunning) return
        setComparing([minIdx, j])
        await sleep(101 - speed)
        
        if (arr[j] < arr[minIdx]) {
          minIdx = j
        }
        setStep(prev => prev + 1)
      }
      
      if (minIdx !== i) {
        setSwapped([i, minIdx])
        await sleep(50)
        ;[arr[i], arr[minIdx]] = [arr[minIdx], arr[i]]
        setArray([...arr])
        setSwapped([])
      }
      sortedIndices.push(i)
      setSorted([...sortedIndices])
    }
    setIsRunning(false)
  }

  const insertionSort = async () => {
    const arr = [...array]
    const sortedIndices: number[] = [0]
    
    for (let i = 1; i < arr.length; i++) {
      const key = arr[i]
      let j = i - 1
      
      while (j >= 0 && arr[j] > key) {
        if (!isRunning) return
        setComparing([j, j + 1])
        await sleep(101 - speed)
        
        arr[j + 1] = arr[j]
        setArray([...arr])
        setStep(prev => prev + 1)
        j--
      }
      arr[j + 1] = key
      setArray([...arr])
      sortedIndices.push(i)
      setSorted([...sortedIndices.map((_, idx) => idx)])
    }
    setSorted(arr.map((_, i) => i))
    setIsRunning(false)
  }

  const startSort = async () => {
    setIsRunning(true)
    setSorted([])
    setStep(0)
    
    switch (algorithm) {
      case 'bubble':
        await bubbleSort()
        break
      case 'selection':
        await selectionSort()
        break
      case 'insertion':
        await insertionSort()
        break
      default:
        await bubbleSort()
    }
  }

  const stopSort = () => {
    setIsRunning(false)
    setComparing([])
    setSwapped([])
  }

  const algorithmName = {
    bubble: 'Bubble Sort',
    quick: 'Quick Sort',
    merge: 'Merge Sort',
    selection: 'Selection Sort',
    insertion: 'Insertion Sort',
    heap: 'Heap Sort'
  }

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{algorithmName[algorithm]}</h3>
        <span className="text-sm text-muted-foreground">Steps: {step}</span>
      </div>
      
      <div className="h-48 flex items-end justify-center gap-1 bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
        {array.map((value, idx) => (
          <motion.div
            key={idx}
            initial={false}
            animate={{
              height: `${value * 1.5}px`,
              backgroundColor: sorted.includes(idx) 
                ? '#10b981' 
                : swapped.includes(idx)
                  ? '#ef4444'
                  : comparing.includes(idx) 
                    ? '#f59e0b' 
                    : '#6366f1'
            }}
            className="w-4 rounded-t-sm transition-colors"
            transition={{ duration: 0.1 }}
          />
        ))}
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex gap-2">
          {!isRunning ? (
            <Button onClick={startSort} size="sm">
              <Play className="h-4 w-4 mr-1" />
              Start
            </Button>
          ) : (
            <Button onClick={stopSort} size="sm" variant="secondary">
              <Pause className="h-4 w-4 mr-1" />
              Pause
            </Button>
          )}
          <Button onClick={generateArray} size="sm" variant="outline">
            <RotateCcw className="h-4 w-4 mr-1" />
            Reset
          </Button>
        </div>
        
        <div className="flex items-center gap-2 flex-1">
          <span className="text-xs text-muted-foreground">Speed</span>
          <Slider
            value={[speed]}
            onValueChange={([value]) => setSpeed(value)}
            max={100}
            min={1}
            className="w-32"
          />
        </div>
      </div>
    </div>
  )
}

// Tree Visualization Component
interface TreeNode {
  value: number
  left?: TreeNode
  right?: TreeNode
}

interface TreeVisualizerProps {
  type?: 'binary' | 'bst' | 'avl' | 'heap'
  className?: string
}

export function TreeVisualizer({ type = 'bst', className }: TreeVisualizerProps) {
  const [highlighted, setHighlighted] = useState<number[]>([])
  const [traversalOrder, setTraversalOrder] = useState<number[]>([])
  const [traversing, setTraversing] = useState(false)

  // Sample BST
  const tree: TreeNode = {
    value: 50,
    left: {
      value: 30,
      left: { value: 20 },
      right: { value: 40 }
    },
    right: {
      value: 70,
      left: { value: 60 },
      right: { value: 80 }
    }
  }

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const inorderTraversal = async (node?: TreeNode, path: number[] = []): Promise<number[]> => {
    if (!node) return path
    path = await inorderTraversal(node.left, path)
    setHighlighted([node.value])
    setTraversalOrder(prev => [...prev, node.value])
    await sleep(500)
    path.push(node.value)
    return await inorderTraversal(node.right, path)
  }

  const preorderTraversal = async (node?: TreeNode, path: number[] = []): Promise<number[]> => {
    if (!node) return path
    setHighlighted([node.value])
    setTraversalOrder(prev => [...prev, node.value])
    await sleep(500)
    path.push(node.value)
    path = await preorderTraversal(node.left, path)
    return await preorderTraversal(node.right, path)
  }

  const postorderTraversal = async (node?: TreeNode, path: number[] = []): Promise<number[]> => {
    if (!node) return path
    path = await postorderTraversal(node.left, path)
    path = await postorderTraversal(node.right, path)
    setHighlighted([node.value])
    setTraversalOrder(prev => [...prev, node.value])
    await sleep(500)
    path.push(node.value)
    return path
  }

  const startTraversal = async (type: 'inorder' | 'preorder' | 'postorder') => {
    setTraversing(true)
    setTraversalOrder([])
    setHighlighted([])
    
    switch (type) {
      case 'inorder':
        await inorderTraversal(tree)
        break
      case 'preorder':
        await preorderTraversal(tree)
        break
      case 'postorder':
        await postorderTraversal(tree)
        break
    }
    
    setTraversing(false)
    setHighlighted([])
  }

  const renderNode = (node: TreeNode | undefined, level: number = 0) => {
    if (!node) return null
    
    return (
      <div className="flex flex-col items-center">
        <motion.div
          className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors",
            highlighted.includes(node.value)
              ? "bg-amber-500 border-amber-600 text-white"
              : traversalOrder.includes(node.value)
                ? "bg-emerald-500 border-emerald-600 text-white"
                : "bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600"
          )}
          animate={{
            scale: highlighted.includes(node.value) ? 1.2 : 1
          }}
        >
          {node.value}
        </motion.div>
        {(node.left || node.right) && (
          <div className="flex gap-8 mt-4">
            <div className="flex flex-col items-center">
              {node.left && (
                <>
                  <div className="w-px h-4 bg-slate-300 dark:bg-slate-600" />
                  {renderNode(node.left, level + 1)}
                </>
              )}
            </div>
            <div className="flex flex-col items-center">
              {node.right && (
                <>
                  <div className="w-px h-4 bg-slate-300 dark:bg-slate-600" />
                  {renderNode(node.right, level + 1)}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Binary Search Tree Traversal</h3>
      </div>
      
      <div className="h-64 flex items-center justify-center bg-slate-50 dark:bg-slate-800/50 rounded-lg overflow-auto">
        {renderNode(tree)}
      </div>
      
      <div className="flex items-center gap-2">
        <Button 
          onClick={() => startTraversal('inorder')} 
          size="sm"
          disabled={traversing}
        >
          Inorder
        </Button>
        <Button 
          onClick={() => startTraversal('preorder')} 
          size="sm"
          disabled={traversing}
        >
          Preorder
        </Button>
        <Button 
          onClick={() => startTraversal('postorder')} 
          size="sm"
          disabled={traversing}
        >
          Postorder
        </Button>
        <Button 
          onClick={() => { setTraversalOrder([]); setHighlighted([]) }} 
          size="sm" 
          variant="outline"
          disabled={traversing}
        >
          Reset
        </Button>
      </div>
      
      {traversalOrder.length > 0 && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Order:</span>
          <div className="flex gap-1">
            {traversalOrder.map((val, idx) => (
              <span key={idx} className="text-sm font-mono">
                {val}{idx < traversalOrder.length - 1 ? ' → ' : ''}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// Graph Visualization Component
interface GraphNode {
  id: string
  x: number
  y: number
}

interface GraphEdge {
  from: string
  to: string
  weight?: number
}

interface GraphVisualizerProps {
  algorithm?: 'bfs' | 'dfs' | 'dijkstra'
  className?: string
}

export function GraphVisualizer({ algorithm = 'bfs', className }: GraphVisualizerProps) {
  const [visited, setVisited] = useState<string[]>([])
  const [current, setCurrent] = useState<string>('')
  const [path, setPath] = useState<string[]>([])
  const [isRunning, setIsRunning] = useState(false)

  const nodes: GraphNode[] = [
    { id: 'A', x: 150, y: 50 },
    { id: 'B', x: 50, y: 130 },
    { id: 'C', x: 250, y: 130 },
    { id: 'D', x: 100, y: 210 },
    { id: 'E', x: 200, y: 210 },
    { id: 'F', x: 150, y: 280 }
  ]

  const edges: GraphEdge[] = [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'D' },
    { from: 'C', to: 'E' },
    { from: 'D', to: 'E' },
    { from: 'D', to: 'F' },
    { from: 'E', to: 'F' }
  ]

  const adjacencyList: Record<string, string[]> = {
    'A': ['B', 'C'],
    'B': ['A', 'D'],
    'C': ['A', 'E'],
    'D': ['B', 'E', 'F'],
    'E': ['C', 'D', 'F'],
    'F': ['D', 'E']
  }

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const bfs = async () => {
    setIsRunning(true)
    setVisited([])
    setPath([])
    
    const queue: string[] = ['A']
    const visitedSet = new Set<string>()
    
    while (queue.length > 0) {
      const node = queue.shift()!
      if (visitedSet.has(node)) continue
      
      visitedSet.add(node)
      setCurrent(node)
      setVisited(Array.from(visitedSet))
      await sleep(800)
      
      for (const neighbor of adjacencyList[node]) {
        if (!visitedSet.has(neighbor)) {
          queue.push(neighbor)
          setPath(prev => [...prev, `${node}-${neighbor}`])
        }
      }
    }
    
    setIsRunning(false)
    setCurrent('')
  }

  const dfs = async () => {
    setIsRunning(true)
    setVisited([])
    setPath([])
    
    const visitedSet = new Set<string>()
    
    const dfsHelper = async (node: string) => {
      if (visitedSet.has(node)) return
      visitedSet.add(node)
      setCurrent(node)
      setVisited(Array.from(visitedSet))
      await sleep(800)
      
      for (const neighbor of adjacencyList[node]) {
        if (!visitedSet.has(neighbor)) {
          setPath(prev => [...prev, `${node}-${neighbor}`])
          await dfsHelper(neighbor)
        }
      }
    }
    
    await dfsHelper('A')
    setIsRunning(false)
    setCurrent('')
  }

  const startTraversal = async () => {
    if (algorithm === 'bfs') {
      await bfs()
    } else {
      await dfs()
    }
  }

  const reset = () => {
    setVisited([])
    setCurrent('')
    setPath([])
    setIsRunning(false)
  }

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          {algorithm === 'bfs' ? 'Breadth-First Search (BFS)' : 'Depth-First Search (DFS)'}
        </h3>
      </div>
      
      <div className="h-72 relative bg-slate-50 dark:bg-slate-800/50 rounded-lg">
        <svg className="absolute inset-0 w-full h-full">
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
                stroke={isHighlighted ? '#f59e0b' : '#94a3b8'}
                strokeWidth={isHighlighted ? 3 : 2}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5 }}
              />
            )
          })}
        </svg>
        
        {nodes.map((node) => (
          <motion.div
            key={node.id}
            className={cn(
              "absolute w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors",
              current === node.id
                ? "bg-amber-500 border-amber-600 text-white scale-110"
                : visited.includes(node.id)
                  ? "bg-emerald-500 border-emerald-600 text-white"
                  : "bg-slate-100 dark:bg-slate-700 border-slate-300 dark:border-slate-500"
            )}
            style={{ left: node.x - 20, top: node.y - 20 }}
            animate={{
              scale: current === node.id ? 1.2 : 1
            }}
          >
            {node.id}
          </motion.div>
        ))}
      </div>
      
      <div className="flex items-center gap-2">
        <Button onClick={startTraversal} size="sm" disabled={isRunning}>
          <Play className="h-4 w-4 mr-1" />
          Start
        </Button>
        <Button onClick={reset} size="sm" variant="outline" disabled={isRunning}>
          <RotateCcw className="h-4 w-4 mr-1" />
          Reset
        </Button>
      </div>
      
      {visited.length > 0 && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Visited:</span>
          <div className="flex gap-1">
            {visited.map((val, idx) => (
              <span key={idx} className="text-sm font-mono">
                {val}{idx < visited.length - 1 ? ' → ' : ''}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// Linked List Visualization
interface LinkedListNode {
  value: number
  next: LinkedListNode | null
}

interface LinkedListVisualizerProps {
  type?: 'singly' | 'doubly' | 'circular'
  className?: string
}

export function LinkedListVisualizer({ type = 'singly', className }: LinkedListVisualizerProps) {
  const [nodes, setNodes] = useState<number[]>([10, 20, 30, 40, 50])
  const [highlighted, setHighlighted] = useState<number>(-1)
  const [isTraversing, setIsTraversing] = useState(false)

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const traverse = async () => {
    setIsTraversing(true)
    for (let i = 0; i < nodes.length; i++) {
      setHighlighted(i)
      await sleep(500)
    }
    setIsTraversing(false)
    setHighlighted(-1)
  }

  const addNode = () => {
    const newValue = Math.floor(Math.random() * 100) + 1
    setNodes([...nodes, newValue])
  }

  const removeNode = () => {
    if (nodes.length > 0) {
      setNodes(nodes.slice(1))
    }
  }

  const insertAtHead = () => {
    const newValue = Math.floor(Math.random() * 100) + 1
    setNodes([newValue, ...nodes])
  }

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          {type === 'singly' ? 'Singly Linked List' : type === 'doubly' ? 'Doubly Linked List' : 'Circular Linked List'}
        </h3>
      </div>
      
      <div className="flex items-center justify-start gap-1 overflow-x-auto py-4 px-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg min-h-[80px]">
        <AnimatePresence>
          {nodes.map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: highlighted === idx ? 1.1 : 1, 
                opacity: 1 
              }}
              exit={{ scale: 0, opacity: 0 }}
              className="flex items-center"
            >
              <div
                className={cn(
                  "flex items-center justify-center w-12 h-12 border-2 rounded-lg font-bold transition-colors",
                  highlighted === idx
                    ? "bg-amber-500 border-amber-600 text-white"
                    : "bg-slate-100 dark:bg-slate-700 border-slate-300 dark:border-slate-500"
                )}
              >
                {value}
              </div>
              {idx < nodes.length - 1 && (
                <div className="flex items-center mx-1">
                  {type === 'doubly' && (
                    <div className="w-4 h-0.5 bg-slate-400 dark:bg-slate-500 -mr-1" />
                  )}
                  <div className="flex items-center">
                    <div className="w-4 h-0.5 bg-slate-400 dark:bg-slate-500" />
                    <div className="w-0 h-0 border-t-4 border-b-4 border-l-6 border-transparent border-l-slate-400 dark:border-l-slate-500" />
                  </div>
                </div>
              )}
              {type === 'circular' && idx === nodes.length - 1 && (
                <div className="flex items-center ml-1">
                  <div className="w-4 h-0.5 bg-slate-400 dark:bg-slate-500" />
                  <div className="w-0 h-0 border-t-4 border-b-4 border-l-6 border-transparent border-l-slate-400 dark:border-l-slate-500" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        {type === 'circular' && nodes.length > 0 && (
          <div className="absolute left-2">
            <div className="w-3 h-3 rounded-full bg-slate-400" />
          </div>
        )}
      </div>
      
      <div className="flex items-center gap-2 flex-wrap">
        <Button onClick={traverse} size="sm" disabled={isTraversing}>
          Traverse
        </Button>
        <Button onClick={insertAtHead} size="sm" variant="secondary">
          Insert Head
        </Button>
        <Button onClick={addNode} size="sm" variant="secondary">
          Insert Tail
        </Button>
        <Button onClick={removeNode} size="sm" variant="destructive">
          Remove Head
        </Button>
      </div>
    </div>
  )
}

// Stack Visualization
interface StackVisualizerProps {
  className?: string
}

export function StackVisualizer({ className }: StackVisualizerProps) {
  const [stack, setStack] = useState<number[]>([10, 20, 30])
  const [peeking, setPeeking] = useState(false)
  const [popping, setPopping] = useState(false)

  const push = () => {
    const newValue = Math.floor(Math.random() * 100) + 1
    setStack([...stack, newValue])
  }

  const pop = async () => {
    if (stack.length > 0) {
      setPopping(true)
      await new Promise(resolve => setTimeout(resolve, 300))
      setStack(stack.slice(0, -1))
      setPopping(false)
    }
  }

  const peek = () => {
    setPeeking(true)
    setTimeout(() => setPeeking(false), 1000)
  }

  return (
    <div className={cn("space-y-4", className)}>
      <h3 className="text-lg font-semibold">Stack (LIFO)</h3>
      
      <div className="flex gap-8 items-end">
        <div className="flex flex-col-reverse gap-1 min-h-[200px] border-l-2 border-r-2 border-b-2 border-slate-300 dark:border-slate-600 rounded-b-lg p-2 bg-slate-50 dark:bg-slate-800/50">
          <AnimatePresence>
            {stack.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ y: -50, opacity: 0 }}
                animate={{ 
                  y: 0, 
                  opacity: 1,
                  scale: idx === stack.length - 1 && popping ? 0.8 : 1,
                  backgroundColor: idx === stack.length - 1 && peeking ? '#f59e0b' : '#6366f1'
                }}
                exit={{ y: 50, opacity: 0 }}
                className="flex items-center justify-center w-20 h-10 rounded text-white font-bold"
              >
                {value}
              </motion.div>
            ))}
          </AnimatePresence>
          {stack.length === 0 && (
            <div className="text-center text-slate-400 text-sm py-4">Empty Stack</div>
          )}
        </div>
        
        <div className="flex flex-col gap-2">
          <Button onClick={push} size="sm">
            Push
          </Button>
          <Button onClick={pop} size="sm" variant="secondary" disabled={stack.length === 0}>
            Pop
          </Button>
          <Button onClick={peek} size="sm" variant="outline" disabled={stack.length === 0}>
            Peek
          </Button>
        </div>
      </div>
      
      <div className="text-sm text-muted-foreground">
        <span className="font-medium">Top: </span>
        {stack.length > 0 ? stack[stack.length - 1] : 'Empty'}
      </div>
    </div>
  )
}

// Queue Visualization
interface QueueVisualizerProps {
  className?: string
}

export function QueueVisualizer({ className }: QueueVisualizerProps) {
  const [queue, setQueue] = useState<number[]>([10, 20, 30])
  const [dequeuing, setDequeuing] = useState(false)

  const enqueue = () => {
    const newValue = Math.floor(Math.random() * 100) + 1
    setQueue([...queue, newValue])
  }

  const dequeue = async () => {
    if (queue.length > 0) {
      setDequeuing(true)
      await new Promise(resolve => setTimeout(resolve, 300))
      setQueue(queue.slice(1))
      setDequeuing(false)
    }
  }

  return (
    <div className={cn("space-y-4", className)}>
      <h3 className="text-lg font-semibold">Queue (FIFO)</h3>
      
      <div className="space-y-4">
        <div className="flex items-center gap-1 overflow-x-auto py-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
          <div className="text-xs text-muted-foreground mr-2">← Dequeue</div>
          <AnimatePresence>
            {queue.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ x: 50, opacity: 0 }}
                animate={{ 
                  x: 0, 
                  opacity: 1,
                  scale: idx === 0 && dequeuing ? 0.8 : 1
                }}
                exit={{ x: -50, opacity: 0 }}
                className="flex items-center justify-center w-14 h-14 rounded-lg bg-indigo-500 text-white font-bold shrink-0"
              >
                {value}
              </motion.div>
            ))}
          </AnimatePresence>
          {queue.length === 0 && (
            <div className="text-center text-slate-400 text-sm py-4">Empty Queue</div>
          )}
          <div className="text-xs text-muted-foreground ml-2">Enqueue →</div>
        </div>
        
        <div className="flex gap-2">
          <Button onClick={enqueue} size="sm">
            Enqueue
          </Button>
          <Button onClick={dequeue} size="sm" variant="secondary" disabled={queue.length === 0}>
            Dequeue
          </Button>
        </div>
      </div>
      
      <div className="flex gap-4 text-sm text-muted-foreground">
        <span><span className="font-medium">Front: </span>{queue.length > 0 ? queue[0] : 'Empty'}</span>
        <span><span className="font-medium">Rear: </span>{queue.length > 0 ? queue[queue.length - 1] : 'Empty'}</span>
      </div>
    </div>
  )
}

// Hash Table Visualization
interface HashTableVisualizerProps {
  className?: string
}

export function HashTableVisualizer({ className }: HashTableVisualizerProps) {
  const [table, setTable] = useState<Map<number, [string, number][]>>(new Map())
  const [key, setKey] = useState('')
  const [value, setValue] = useState('')
  const [highlightedBucket, setHighlightedBucket] = useState<number | null>(null)

  const hashFunction = (key: string): number => {
    let hash = 0
    for (let i = 0; i < key.length; i++) {
      hash = (hash << 5) - hash + key.charCodeAt(i)
    }
    return Math.abs(hash) % 10
  }

  const insert = () => {
    if (!key || !value) return
    
    const hash = hashFunction(key)
    const newTable = new Map(table)
    const bucket = newTable.get(hash) || []
    
    const existingIndex = bucket.findIndex(([k]) => k === key)
    if (existingIndex >= 0) {
      bucket[existingIndex] = [key, parseInt(value)]
    } else {
      bucket.push([key, parseInt(value)])
    }
    
    newTable.set(hash, bucket)
    setTable(newTable)
    setHighlightedBucket(hash)
    setTimeout(() => setHighlightedBucket(null), 1000)
    
    setKey('')
    setValue('')
  }

  const get = () => {
    if (!key) return
    
    const hash = hashFunction(key)
    const bucket = table.get(hash) || []
    const entry = bucket.find(([k]) => k === key)
    
    if (entry) {
      setValue(entry[1].toString())
      setHighlightedBucket(hash)
      setTimeout(() => setHighlightedBucket(null), 1000)
    }
  }

  const remove = () => {
    if (!key) return
    
    const hash = hashFunction(key)
    const newTable = new Map(table)
    const bucket = newTable.get(hash) || []
    const newBucket = bucket.filter(([k]) => k !== key)
    
    if (newBucket.length > 0) {
      newTable.set(hash, newBucket)
    } else {
      newTable.delete(hash)
    }
    
    setTable(newTable)
    setKey('')
  }

  return (
    <div className={cn("space-y-4", className)}>
      <h3 className="text-lg font-semibold">Hash Table with Chaining</h3>
      
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Key"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          className="px-3 py-2 border rounded-md bg-background"
        />
        <input
          type="number"
          placeholder="Value"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="px-3 py-2 border rounded-md bg-background w-24"
        />
        <Button onClick={insert} size="sm">Insert</Button>
        <Button onClick={get} size="sm" variant="secondary">Get</Button>
        <Button onClick={remove} size="sm" variant="destructive">Delete</Button>
      </div>
      
      <div className="grid grid-cols-5 gap-2">
        {Array.from({ length: 10 }, (_, i) => {
          const bucket = table.get(i) || []
          const isHighlighted = highlightedBucket === i
          
          return (
            <motion.div
              key={i}
              className={cn(
                "border rounded-lg p-2 min-h-[60px]",
                isHighlighted ? "bg-amber-100 dark:bg-amber-900/30 border-amber-500" : "bg-slate-50 dark:bg-slate-800/50"
              )}
              animate={{ scale: isHighlighted ? 1.05 : 1 }}
            >
              <div className="text-xs text-muted-foreground mb-1">Bucket {i}</div>
              {bucket.map(([k, v], idx) => (
                <div key={idx} className="text-xs bg-indigo-500 text-white rounded px-1 py-0.5 mb-1">
                  {k}: {v}
                </div>
              ))}
            </motion.div>
          )
        })}
      </div>
      
      <div className="text-sm text-muted-foreground">
        Hash function: <code className="bg-muted px-1 rounded">hash(key) % 10</code>
      </div>
    </div>
  )
}
