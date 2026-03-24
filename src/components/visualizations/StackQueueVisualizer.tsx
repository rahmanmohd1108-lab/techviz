'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { RotateCcw } from 'lucide-react'

interface StackVisualizerProps {
  autoRun?: boolean
  className?: string
}

export function StackVisualizer({ autoRun = true, className }: StackVisualizerProps) {
  const [stack, setStack] = useState<number[]>([10, 25, 40])
  const [peeking, setPeeking] = useState(false)
  const [popping, setPopping] = useState(false)
  const [autoDemo, setAutoDemo] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)

  const runAutoDemo = useCallback(async () => {
    setAutoDemo(true)
    
    // Push animation
    await new Promise(r => setTimeout(r, 500))
    const newVal = Math.floor(Math.random() * 90) + 10
    setStack(prev => [...prev, newVal])
    
    await new Promise(r => setTimeout(r, 800))
    
    // Another push
    const newVal2 = Math.floor(Math.random() * 90) + 10
    setStack(prev => [...prev, newVal2])
    
    await new Promise(r => setTimeout(r, 800))
    
    // Peek
    setPeeking(true)
    await new Promise(r => setTimeout(r, 800))
    setPeeking(false)
    
    await new Promise(r => setTimeout(r, 400))
    
    // Pop
    setPopping(true)
    await new Promise(r => setTimeout(r, 300))
    setStack(prev => prev.slice(0, -1))
    setPopping(false)
    
    setAutoDemo(false)
  }, [])

  // Auto-run demo
  useEffect(() => {
    if (!autoRun) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRunRef.current) {
            hasAutoRunRef.current = true
            runAutoDemo()
          }
        })
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [autoRun, runAutoDemo])

  const push = () => {
    const newValue = Math.floor(Math.random() * 90) + 10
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

  const reset = () => {
    setStack([10, 25, 40])
    setPeeking(false)
    setPopping(false)
    hasAutoRunRef.current = false
  }

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">Stack (LIFO)</h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>

      <div className="flex gap-6 items-end">
        <div className="flex flex-col-reverse gap-1 min-h-[180px] border-l-2 border-r-2 border-b-2 border-slate-300 dark:border-slate-600 rounded-b-lg p-2 bg-slate-50 dark:bg-slate-800/50">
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
                className="flex items-center justify-center w-16 h-8 rounded text-white font-bold text-sm"
              >
                {value}
              </motion.div>
            ))}
          </AnimatePresence>
          {stack.length === 0 && (
            <div className="text-center text-slate-400 text-sm py-4 w-16">Empty</div>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Button onClick={push} size="sm" disabled={autoDemo} className="h-8">
            Push
          </Button>
          <Button onClick={pop} size="sm" variant="secondary" disabled={stack.length === 0 || autoDemo} className="h-8">
            Pop
          </Button>
          <Button onClick={peek} size="sm" variant="outline" disabled={stack.length === 0 || autoDemo} className="h-8">
            Peek
          </Button>
        </div>
      </div>

      <div className="text-xs text-muted-foreground">
        <span className="font-medium">Top: </span>
        {stack.length > 0 ? stack[stack.length - 1] : 'Empty'}
      </div>
    </div>
  )
}

interface QueueVisualizerProps {
  autoRun?: boolean
  className?: string
}

export function QueueVisualizer({ autoRun = true, className }: QueueVisualizerProps) {
  const [queue, setQueue] = useState<number[]>([10, 25, 40])
  const [dequeuing, setDequeuing] = useState(false)
  const [autoDemo, setAutoDemo] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)

  const runAutoDemo = useCallback(async () => {
    setAutoDemo(true)
    
    // Enqueue animation
    await new Promise(r => setTimeout(r, 500))
    const newVal = Math.floor(Math.random() * 90) + 10
    setQueue(prev => [...prev, newVal])
    
    await new Promise(r => setTimeout(r, 800))
    
    // Dequeue
    setDequeuing(true)
    await new Promise(r => setTimeout(r, 300))
    setQueue(prev => prev.slice(1))
    setDequeuing(false)
    
    await new Promise(r => setTimeout(r, 500))
    
    // Another enqueue
    const newVal2 = Math.floor(Math.random() * 90) + 10
    setQueue(prev => [...prev, newVal2])
    
    setAutoDemo(false)
  }, [])

  // Auto-run demo
  useEffect(() => {
    if (!autoRun) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRunRef.current) {
            hasAutoRunRef.current = true
            runAutoDemo()
          }
        })
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [autoRun, runAutoDemo])

  const enqueue = () => {
    const newValue = Math.floor(Math.random() * 90) + 10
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

  const reset = () => {
    setQueue([10, 25, 40])
    setDequeuing(false)
    hasAutoRunRef.current = false
  }

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">Queue (FIFO)</h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-1 overflow-x-auto py-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg px-4">
          <span className="text-[10px] text-muted-foreground mr-2 shrink-0">← Out</span>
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
                className="flex items-center justify-center w-12 h-12 rounded-lg bg-indigo-500 text-white font-bold text-sm shrink-0"
              >
                {value}
              </motion.div>
            ))}
          </AnimatePresence>
          {queue.length === 0 && (
            <div className="text-center text-slate-400 text-sm py-4 w-full">Empty Queue</div>
          )}
          <span className="text-[10px] text-muted-foreground ml-2 shrink-0">In →</span>
        </div>

        <div className="flex gap-2">
          <Button onClick={enqueue} size="sm" disabled={autoDemo} className="h-8">
            Enqueue
          </Button>
          <Button onClick={dequeue} size="sm" variant="secondary" disabled={queue.length === 0 || autoDemo} className="h-8">
            Dequeue
          </Button>
        </div>
      </div>

      <div className="flex gap-4 text-xs text-muted-foreground">
        <span><span className="font-medium">Front: </span>{queue.length > 0 ? queue[0] : 'Empty'}</span>
        <span><span className="font-medium">Rear: </span>{queue.length > 0 ? queue[queue.length - 1] : 'Empty'}</span>
      </div>
    </div>
  )
}
