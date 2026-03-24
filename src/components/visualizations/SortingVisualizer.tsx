'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Play, Pause, RotateCcw } from 'lucide-react'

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
  const [array, setArray] = useState<number[]>(createRandomArray(15))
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

  const bubbleSort = useCallback(async (arr: number[], speed: number) => {
    const sortedIndices: number[] = []
    
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (!isRunningRef.current) return arr
        setComparing([j, j + 1])
        await sleep(101 - speed)
        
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
  }, [])

  const selectionSort = useCallback(async (arr: number[], speed: number) => {
    const sortedIndices: number[] = []
    
    for (let i = 0; i < arr.length; i++) {
      let minIdx = i
      for (let j = i + 1; j < arr.length; j++) {
        if (!isRunningRef.current) return arr
        setComparing([minIdx, j])
        await sleep(101 - speed)
        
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
  }, [])

  const insertionSort = useCallback(async (arr: number[], speed: number) => {
    for (let i = 1; i < arr.length; i++) {
      const key = arr[i]
      let j = i - 1
      
      while (j >= 0 && arr[j] > key) {
        if (!isRunningRef.current) return arr
        setComparing([j, j + 1])
        await sleep(101 - speed)
        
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
  }, [])

  const startSort = useCallback(async () => {
    setIsRunning(true)
    isRunningRef.current = true
    setHasStarted(true)
    setSorted([])
    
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
  }, [algorithm, array, speed, bubbleSort, selectionSort, insertionSort])

  const generateArray = useCallback(() => {
    const newArray = createRandomArray(15)
    setArray(newArray)
    setComparing([])
    setSorted([])
    setSwapped([])
    setIsRunning(false)
    isRunningRef.current = false
    setHasStarted(false)
    hasAutoRunRef.current = false
  }, [])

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
            setTimeout(() => startSort(), 500)
          }
        })
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [autoRun, startSort])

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
