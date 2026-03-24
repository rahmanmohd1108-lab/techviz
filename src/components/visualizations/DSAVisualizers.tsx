'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Play, Pause, RotateCcw } from 'lucide-react'

// ============= SORTING VISUALIZER =============
interface SortingVisualizerProps {
  algorithm?: 'bubble' | 'selection' | 'insertion' | 'merge' | 'quick'
  autoRun?: boolean
  className?: string
}

const createRandomArray = (size: number = 15) => 
  Array.from({ length: size }, () => Math.floor(Math.random() * 80) + 20)

export function SortingVisualizer({ 
  algorithm = 'bubble', 
  autoRun = true,
  className 
}: SortingVisualizerProps) {
  const [array, setArray] = useState<number[]>(() => createRandomArray(15))
  const [comparing, setComparing] = useState<number[]>([])
  const [sorted, setSorted] = useState<number[]>([])
  const [swapped, setSwapped] = useState<number[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [speed, setSpeed] = useState(60)
  const [hasStarted, setHasStarted] = useState(false)
  
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)
  const isRunningRef = useRef(false)

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const bubbleSort = async (arr: number[], spd: number) => {
    const sortedIndices: number[] = []
    
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (!isRunningRef.current) return arr
        setComparing([j, j + 1])
        await sleep(101 - spd)
        
        if (arr[j] > arr[j + 1]) {
          setSwapped([j, j + 1])
          await sleep(50)
          ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
          setArray([...arr])
          setSwapped([])
        }
      }
      sortedIndices.unshift(arr.length - i - 1)
      setSorted([...sortedIndices])
    }
    setSorted(arr.map((_, i) => i))
    return arr
  }

  const selectionSort = async (arr: number[], spd: number) => {
    const sortedIndices: number[] = []
    
    for (let i = 0; i < arr.length; i++) {
      let minIdx = i
      for (let j = i + 1; j < arr.length; j++) {
        if (!isRunningRef.current) return arr
        setComparing([minIdx, j])
        await sleep(101 - spd)
        
        if (arr[j] < arr[minIdx]) {
          minIdx = j
        }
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
    return arr
  }

  const insertionSort = async (arr: number[], spd: number) => {
    for (let i = 1; i < arr.length; i++) {
      const key = arr[i]
      let j = i - 1
      
      while (j >= 0 && arr[j] > key) {
        if (!isRunningRef.current) return arr
        setComparing([j, j + 1])
        await sleep(101 - spd)
        
        arr[j + 1] = arr[j]
        setArray([...arr])
        j--
      }
      arr[j + 1] = key
      setArray([...arr])
      setSorted(Array.from({ length: i + 1 }, (_, idx) => idx))
    }
    setSorted(arr.map((_, i) => i))
    return arr
  }

  const startSort = async () => {
    setIsRunning(true)
    isRunningRef.current = true
    setHasStarted(true)
    setSorted([])
    setComparing([])
    setSwapped([])
    
    const arr = [...array]
    
    switch (algorithm) {
      case 'bubble':
        await bubbleSort(arr, speed)
        break
      case 'selection':
        await selectionSort(arr, speed)
        break
      case 'insertion':
        await insertionSort(arr, speed)
        break
      default:
        await bubbleSort(arr, speed)
    }
    
    setIsRunning(false)
    isRunningRef.current = false
  }

  const generateArray = () => {
    const newArray = createRandomArray(15)
    setArray(newArray)
    setComparing([])
    setSorted([])
    setSwapped([])
    setIsRunning(false)
    isRunningRef.current = false
    setHasStarted(false)
    hasAutoRunRef.current = false
  }

  const stopSort = () => {
    setIsRunning(false)
    isRunningRef.current = false
    setComparing([])
    setSwapped([])
  }

  // Auto-run when component becomes visible
  useEffect(() => {
    if (!autoRun) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRunRef.current) {
            hasAutoRunRef.current = true
            setTimeout(() => startSort(), 800)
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

  const algorithmNames: Record<string, string> = {
    bubble: 'Bubble Sort',
    selection: 'Selection Sort',
    insertion: 'Insertion Sort',
    merge: 'Merge Sort',
    quick: 'Quick Sort'
  }

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">{algorithmNames[algorithm]}</h4>
        <span className="text-xs text-muted-foreground">
          {sorted.length === array.length ? '✓ Sorted!' : `${array.length} elements`}
        </span>
      </div>
      
      <div className="h-40 flex items-end justify-center gap-[2px] bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
        <AnimatePresence>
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
                      : '#6366f1',
                scale: comparing.includes(idx) ? 1.05 : 1
              }}
              className="w-3 rounded-t transition-colors"
              transition={{ duration: 0.15 }}
            />
          ))}
        </AnimatePresence>
      </div>
      
      <div className="flex items-center gap-3">
        <div className="flex gap-2">
          {!isRunning ? (
            <Button onClick={startSort} size="sm" className="h-8">
              <Play className="h-3 w-3 mr-1" />
              {hasStarted ? 'Restart' : 'Start'}
            </Button>
          ) : (
            <Button onClick={stopSort} size="sm" variant="secondary" className="h-8">
              <Pause className="h-3 w-3 mr-1" />
              Pause
            </Button>
          )}
          <Button onClick={generateArray} size="sm" variant="outline" className="h-8">
            <RotateCcw className="h-3 w-3 mr-1" />
            Reset
          </Button>
        </div>
        
        <div className="flex items-center gap-2 flex-1">
          <span className="text-xs text-muted-foreground shrink-0">Speed</span>
          <Slider
            value={[speed]}
            onValueChange={([value]) => setSpeed(value)}
            max={100}
            min={10}
            className="w-24"
          />
        </div>
      </div>
    </div>
  )
}

// ============= BINARY SEARCH VISUALIZER =============
interface SearchingVisualizerProps {
  algorithm?: 'binary' | 'linear'
  autoRun?: boolean
  className?: string
}

export function SearchingVisualizer({ 
  algorithm = 'binary', 
  autoRun = true,
  className 
}: SearchingVisualizerProps) {
  const [array] = useState<number[]>([2, 5, 8, 12, 16, 23, 38, 45, 56, 67, 78, 89])
  const [target] = useState<number>(23)
  const [left, setLeft] = useState<number>(0)
  const [right, setRight] = useState<number>(11)
  const [mid, setMid] = useState<number>(-1)
  const [current, setCurrent] = useState<number>(-1)
  const [found, setFound] = useState<number>(-1)
  const [checked, setChecked] = useState<number[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [step, setStep] = useState(0)
  
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)
  const isRunningRef = useRef(false)

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const binarySearch = async () => {
    let l = 0
    let r = array.length - 1
    
    while (l <= r && isRunningRef.current) {
      const m = Math.floor((l + r) / 2)
      setLeft(l)
      setRight(r)
      setMid(m)
      setCurrent(m)
      setStep(prev => prev + 1)
      await sleep(800)
      
      if (array[m] === target) {
        setFound(m)
        return
      }
      
      setChecked(prev => [...prev, m])
      
      if (array[m] < target) {
        l = m + 1
      } else {
        r = m - 1
      }
    }
  }

  const linearSearch = async () => {
    for (let i = 0; i < array.length && isRunningRef.current; i++) {
      setCurrent(i)
      setStep(prev => prev + 1)
      await sleep(400)
      
      if (array[i] === target) {
        setFound(i)
        return
      }
      
      setChecked(prev => [...prev, i])
    }
  }

  const startSearch = async () => {
    setIsRunning(true)
    isRunningRef.current = true
    setFound(-1)
    setChecked([])
    setLeft(0)
    setRight(array.length - 1)
    setMid(-1)
    setCurrent(-1)
    setStep(0)
    
    if (algorithm === 'binary') {
      await binarySearch()
    } else {
      await linearSearch()
    }
    
    setIsRunning(false)
    isRunningRef.current = false
  }

  const reset = () => {
    setIsRunning(false)
    isRunningRef.current = false
    setFound(-1)
    setChecked([])
    setLeft(0)
    setRight(array.length - 1)
    setMid(-1)
    setCurrent(-1)
    setStep(0)
    hasAutoRunRef.current = false
  }

  // Auto-run when component becomes visible
  useEffect(() => {
    if (!autoRun) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRunRef.current) {
            hasAutoRunRef.current = true
            setTimeout(() => startSearch(), 800)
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

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">
          {algorithm === 'binary' ? 'Binary Search' : 'Linear Search'}
        </h4>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>Target: {target}</span>
          <span>Steps: {step}</span>
        </div>
      </div>
      
      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
        <div className="flex items-center justify-center gap-1 mb-4">
          {array.map((value, idx) => (
            <motion.div
              key={idx}
              className={cn(
                "w-10 h-14 flex flex-col items-center justify-center rounded border-2 text-sm font-bold transition-all",
                found === idx 
                  ? "bg-emerald-500 border-emerald-600 text-white"
                  : current === idx
                    ? "bg-amber-500 border-amber-600 text-white scale-110"
                    : checked.includes(idx)
                      ? "bg-slate-300 dark:bg-slate-600 border-slate-400 dark:border-slate-500 text-slate-600 dark:text-slate-300"
                      : "bg-slate-100 dark:bg-slate-700 border-slate-300 dark:border-slate-500"
              )}
              animate={{
                scale: current === idx ? 1.1 : 1
              }}
            >
              <span>{value}</span>
              <span className="text-[10px] opacity-70">[{idx}]</span>
            </motion.div>
          ))}
        </div>
        
        {algorithm === 'binary' && (
          <div className="flex justify-center gap-4 text-xs">
            <span className="text-blue-500 font-medium">Left: {left}</span>
            <span className="text-purple-500 font-medium">Mid: {mid >= 0 ? mid : '-'}</span>
            <span className="text-red-500 font-medium">Right: {right}</span>
          </div>
        )}
        
        {found >= 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mt-4 text-emerald-600 dark:text-emerald-400 font-medium"
          >
            ✓ Found {target} at index {found}!
          </motion.div>
        )}
      </div>
      
      <div className="flex items-center gap-2">
        <Button onClick={startSearch} size="sm" disabled={isRunning} className="h-8">
          <Play className="h-3 w-3 mr-1" />
          {isRunning ? 'Searching...' : 'Start'}
        </Button>
        <Button onClick={reset} size="sm" variant="outline" className="h-8">
          <RotateCcw className="h-3 w-3 mr-1" />
          Reset
        </Button>
      </div>
    </div>
  )
}

// ============= ARRAY OPERATIONS VISUALIZER =============
interface ArrayOpsVisualizerProps {
  autoRun?: boolean
  className?: string
}

export function ArrayOpsVisualizer({ autoRun = true, className }: ArrayOpsVisualizerProps) {
  const [array, setArray] = useState<number[]>([10, 25, 40, 55, 70])
  const [highlighted, setHighlighted] = useState<number>(-1)
  const [operation, setOperation] = useState<string>('')
  
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const runDemo = async () => {
    // Insert at end
    setOperation('Insert at end: push(85)')
    await sleep(500)
    setArray(prev => [...prev, 85])
    setHighlighted(5)
    await sleep(1000)
    
    // Insert at beginning
    setOperation('Insert at start: unshift(5)')
    await sleep(500)
    setArray(prev => [5, ...prev])
    setHighlighted(0)
    await sleep(1000)
    
    // Access element
    setOperation('Access: arr[2] = 40')
    setHighlighted(2)
    await sleep(1000)
    
    // Remove from end
    setOperation('Remove from end: pop()')
    await sleep(500)
    setArray(prev => prev.slice(0, -1))
    setHighlighted(-1)
    await sleep(1000)
    
    setOperation('')
    setHighlighted(-1)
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
    setArray([10, 25, 40, 55, 70])
    setHighlighted(-1)
    setOperation('')
    hasAutoRunRef.current = false
  }

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">Array Operations</h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>
      
      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
        <div className="flex items-center justify-center gap-1 mb-3">
          {array.map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: highlighted === idx ? 1.1 : 1, 
                opacity: 1 
              }}
              className={cn(
                "w-12 h-12 flex items-center justify-center rounded border-2 text-sm font-bold transition-all",
                highlighted === idx
                  ? "bg-amber-500 border-amber-600 text-white"
                  : "bg-slate-100 dark:bg-slate-700 border-slate-300 dark:border-slate-500"
              )}
            >
              {value}
            </motion.div>
          ))}
        </div>
        
        {operation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-sm font-mono text-muted-foreground"
          >
            {operation}
          </motion.div>
        )}
        
        <div className="mt-3 flex justify-center gap-2 text-xs">
          <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 rounded">Index: 0-{array.length - 1}</span>
          <span className="px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 rounded">Length: {array.length}</span>
        </div>
      </div>
    </div>
  )
}

// ============= COMPLEXITY VISUALIZER =============
interface ComplexityVisualizerProps {
  className?: string
}

export function ComplexityVisualizer({ className }: ComplexityVisualizerProps) {
  const [animated, setAnimated] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimated(true)
          }
        })
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const complexities = [
    { name: 'O(1)', label: 'Constant', height: 20, color: '#10b981' },
    { name: 'O(log n)', label: 'Logarithmic', height: 35, color: '#3b82f6' },
    { name: 'O(n)', label: 'Linear', height: 60, color: '#f59e0b' },
    { name: 'O(n log n)', label: 'Linearithmic', height: 90, color: '#f97316' },
    { name: 'O(n²)', label: 'Quadratic', height: 130, color: '#ef4444' },
    { name: 'O(2ⁿ)', label: 'Exponential', height: 160, color: '#dc2626' }
  ]

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <h4 className="text-base font-semibold">Time Complexity Comparison</h4>
      
      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
        <div className="flex items-end justify-center gap-4 h-48">
          {complexities.map((c, idx) => (
            <motion.div
              key={c.name}
              className="flex flex-col items-center"
              initial={{ height: 0 }}
              animate={{ height: animated ? c.height : 0 }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
            >
              <div 
                className="w-16 rounded-t flex items-end justify-center pb-2"
                style={{ backgroundColor: c.color, height: '100%' }}
              >
                <span className="text-white text-xs font-bold">{c.name}</span>
              </div>
              <div className="text-[10px] text-muted-foreground mt-1 text-center">
                {c.label}
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-4 text-center text-xs text-muted-foreground">
          Bars represent relative execution time as input size grows
        </div>
      </div>
    </div>
  )
}

// ============= TWO POINTER VISUALIZER =============
interface TwoPointerVisualizerProps {
  autoRun?: boolean
  className?: string
}

export function TwoPointerVisualizer({ autoRun = true, className }: TwoPointerVisualizerProps) {
  const [array] = useState<number[]>([1, 2, 3, 4, 6, 8, 9, 10, 12, 15])
  const [left, setLeft] = useState(0)
  const [right, setRight] = useState(9)
  const [target] = useState(14)
  const [found, setFound] = useState<{ left: number; right: number } | null>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [checked, setChecked] = useState<string[]>([])
  
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)
  const isRunningRef = useRef(false)

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const runTwoPointer = async () => {
    setIsRunning(true)
    isRunningRef.current = true
    setFound(null)
    setChecked([])
    
    let l = 0
    let r = array.length - 1
    
    while (l < r && isRunningRef.current) {
      setLeft(l)
      setRight(r)
      const sum = array[l] + array[r]
      setChecked(prev => [...prev, `${l},${r}`])
      await sleep(800)
      
      if (sum === target) {
        setFound({ left: l, right: r })
        setIsRunning(false)
        isRunningRef.current = false
        return
      }
      
      if (sum < target) {
        l++
      } else {
        r--
      }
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
            setTimeout(() => runTwoPointer(), 800)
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
    setLeft(0)
    setRight(9)
    setFound(null)
    setChecked([])
    setIsRunning(false)
    isRunningRef.current = false
    hasAutoRunRef.current = false
  }

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">Two Pointer Technique</h4>
        <span className="text-xs text-muted-foreground">Find pair summing to {target}</span>
      </div>
      
      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
        <div className="flex items-center justify-center gap-1 mb-3">
          {array.map((value, idx) => (
            <motion.div
              key={idx}
              className={cn(
                "w-10 h-12 flex flex-col items-center justify-center rounded border-2 text-sm font-bold transition-all",
                found && (found.left === idx || found.right === idx)
                  ? "bg-emerald-500 border-emerald-600 text-white"
                  : left === idx
                    ? "bg-blue-500 border-blue-600 text-white"
                    : right === idx
                      ? "bg-red-500 border-red-600 text-white"
                      : "bg-slate-100 dark:bg-slate-700 border-slate-300"
              )}
              animate={{
                scale: left === idx || right === idx ? 1.1 : 1
              }}
            >
              <span>{value}</span>
              <span className="text-[9px] opacity-70">[{idx}]</span>
            </motion.div>
          ))}
        </div>
        
        <div className="flex justify-center gap-4 text-xs mb-2">
          <span className="text-blue-500">← Left</span>
          <span className="text-red-500">Right →</span>
        </div>
        
        {found && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-emerald-600 font-medium"
          >
            ✓ Found! {array[found.left]} + {array[found.right]} = {target}
          </motion.div>
        )}
      </div>
      
      <div className="flex items-center gap-2">
        <Button onClick={runTwoPointer} size="sm" disabled={isRunning} className="h-8">
          <Play className="h-3 w-3 mr-1" />
          Start
        </Button>
        <Button onClick={reset} size="sm" variant="outline" className="h-8">
          <RotateCcw className="h-3 w-3 mr-1" />
          Reset
        </Button>
      </div>
    </div>
  )
}

// ============= SLIDING WINDOW VISUALIZER =============
interface SlidingWindowVisualizerProps {
  autoRun?: boolean
  className?: string
}

export function SlidingWindowVisualizer({ autoRun = true, className }: SlidingWindowVisualizerProps) {
  const [array] = useState<number[]>([2, 1, 5, 1, 3, 2])
  const [k] = useState(3)
  const [start, setStart] = useState(0)
  const [maxSum, setMaxSum] = useState(0)
  const [currentSum, setCurrentSum] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)
  const isRunningRef = useRef(false)

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const runSlidingWindow = async () => {
    setIsRunning(true)
    isRunningRef.current = true
    setMaxSum(0)
    
    let sum = 0
    for (let i = 0; i < k; i++) {
      sum += array[i]
    }
    setMaxSum(sum)
    setCurrentSum(sum)
    await sleep(600)
    
    for (let i = k; i < array.length && isRunningRef.current; i++) {
      setStart(i - k + 1)
      sum = sum - array[i - k] + array[i]
      setCurrentSum(sum)
      await sleep(600)
      
      if (sum > maxSum) {
        setMaxSum(sum)
      }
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
            setTimeout(() => runSlidingWindow(), 800)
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
    setStart(0)
    setMaxSum(0)
    setCurrentSum(0)
    setIsRunning(false)
    isRunningRef.current = false
    hasAutoRunRef.current = false
  }

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">Sliding Window (Max Sum)</h4>
        <span className="text-xs text-muted-foreground">Window size: {k}</span>
      </div>
      
      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
        <div className="flex items-center justify-center gap-1 mb-3">
          {array.map((value, idx) => (
            <motion.div
              key={idx}
              className={cn(
                "w-12 h-12 flex items-center justify-center rounded border-2 text-sm font-bold transition-all",
                idx >= start && idx < start + k
                  ? "bg-amber-500 border-amber-600 text-white"
                  : "bg-slate-100 dark:bg-slate-700 border-slate-300"
              )}
              animate={{
                scale: idx >= start && idx < start + k ? 1.05 : 1
              }}
            >
              {value}
            </motion.div>
          ))}
        </div>
        
        <div className="flex justify-center gap-4 text-xs">
          <span className="px-2 py-1 bg-amber-100 dark:bg-amber-900/30 rounded">
            Current: {currentSum}
          </span>
          <span className="px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 rounded">
            Max: {maxSum}
          </span>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <Button onClick={runSlidingWindow} size="sm" disabled={isRunning} className="h-8">
          <Play className="h-3 w-3 mr-1" />
          Start
        </Button>
        <Button onClick={reset} size="sm" variant="outline" className="h-8">
          <RotateCcw className="h-3 w-3 mr-1" />
          Reset
        </Button>
      </div>
    </div>
  )
}
