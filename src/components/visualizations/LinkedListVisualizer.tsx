'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { RotateCcw } from 'lucide-react'

interface LinkedListVisualizerProps {
  type?: 'singly' | 'doubly' | 'circular'
  autoRun?: boolean
  className?: string
}

export function LinkedListVisualizer({ 
  type = 'singly', 
  autoRun = true,
  className 
}: LinkedListVisualizerProps) {
  const [nodes, setNodes] = useState<number[]>([10, 25, 40, 55, 70, 85])
  const [highlighted, setHighlighted] = useState<number>(-1)
  const [isTraversing, setIsTraversing] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const traverse = useCallback(async () => {
    setIsTraversing(true)
    for (let i = 0; i < nodes.length; i++) {
      setHighlighted(i)
      await sleep(400)
    }
    setIsTraversing(false)
    setTimeout(() => setHighlighted(-1), 500)
  }, [nodes.length])

  // Auto-run traversal on visibility
  useEffect(() => {
    if (!autoRun) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRunRef.current) {
            hasAutoRunRef.current = true
            setTimeout(() => traverse(), 500)
          }
        })
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [autoRun, traverse])

  const addNode = () => {
    const newValue = Math.floor(Math.random() * 90) + 10
    setNodes([...nodes, newValue])
  }

  const removeNode = () => {
    if (nodes.length > 0) {
      setNodes(nodes.slice(1))
    }
  }

  const insertAtHead = () => {
    const newValue = Math.floor(Math.random() * 90) + 10
    setNodes([newValue, ...nodes])
  }

  const reset = () => {
    setNodes([10, 25, 40, 55, 70, 85])
    setHighlighted(-1)
    setIsTraversing(false)
    hasAutoRunRef.current = false
  }

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">
          {type === 'singly' ? 'Singly Linked List' : type === 'doubly' ? 'Doubly Linked List' : 'Circular Linked List'}
        </h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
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
              <motion.div
                className={cn(
                  "flex items-center justify-center w-12 h-12 border-2 rounded-lg font-bold transition-colors",
                  highlighted === idx
                    ? "bg-amber-500 border-amber-600 text-white"
                    : "bg-slate-100 dark:bg-slate-700 border-slate-300 dark:border-slate-500"
                )}
                animate={{ scale: highlighted === idx ? 1.1 : 1 }}
              >
                {value}
              </motion.div>
              {idx < nodes.length - 1 && (
                <div className="flex items-center mx-1">
                  {type === 'doubly' && (
                    <div className="flex items-center -mr-1">
                      <div className="w-3 h-0.5 bg-slate-400" />
                      <div className="w-0 h-0 border-t-3 border-b-3 border-r-4 border-transparent border-r-slate-400" />
                    </div>
                  )}
                  <div className="flex items-center">
                    <div className="w-4 h-0.5 bg-slate-400" />
                    <div className="w-0 h-0 border-t-3 border-b-3 border-l-4 border-transparent border-l-slate-400" />
                  </div>
                </div>
              )}
              {type === 'circular' && idx === nodes.length - 1 && (
                <div className="flex items-center ml-1">
                  <div className="w-4 h-0.5 bg-slate-400" />
                  <div className="w-0 h-0 border-t-3 border-b-3 border-l-4 border-transparent border-l-slate-400" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        {nodes.length === 0 && (
          <div className="text-center text-slate-400 text-sm py-4 w-full">Empty List</div>
        )}
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <Button onClick={traverse} size="sm" disabled={isTraversing} className="h-8">
          Traverse
        </Button>
        <Button onClick={insertAtHead} size="sm" variant="secondary" className="h-8">
          Insert Head
        </Button>
        <Button onClick={addNode} size="sm" variant="secondary" className="h-8">
          Insert Tail
        </Button>
        <Button onClick={removeNode} size="sm" variant="destructive" className="h-8">
          Remove Head
        </Button>
      </div>
    </div>
  )
}
