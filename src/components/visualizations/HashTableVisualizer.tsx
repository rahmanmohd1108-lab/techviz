'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { RotateCcw } from 'lucide-react'

interface HashTableVisualizerProps {
  autoRun?: boolean
  className?: string
}

export function HashTableVisualizer({ autoRun = true, className }: HashTableVisualizerProps) {
  const [table, setTable] = useState<Map<number, [string, number][]>>(new Map())
  const [key, setKey] = useState('')
  const [value, setValue] = useState('')
  const [highlightedBucket, setHighlightedBucket] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)

  const hashFunction = (key: string): number => {
    let hash = 0
    for (let i = 0; i < key.length; i++) {
      hash = (hash << 5) - hash + key.charCodeAt(i)
    }
    return Math.abs(hash) % 10
  }

  const runAutoDemo = useCallback(async () => {
    const demoData: [string, number][] = [
      ['apple', 5],
      ['banana', 8],
      ['cherry', 12],
      ['date', 3],
      ['grape', 15]
    ]

    for (const [k, v] of demoData) {
      const hash = hashFunction(k)
      setHighlightedBucket(hash)
      
      setTable(prev => {
        const newTable = new Map(prev)
        const bucket = newTable.get(hash) || []
        bucket.push([k, v])
        newTable.set(hash, bucket)
        return newTable
      })
      
      await new Promise(r => setTimeout(r, 600))
      setHighlightedBucket(null)
      await new Promise(r => setTimeout(r, 200))
    }
  }, [])

  // Auto-run demo
  useEffect(() => {
    if (!autoRun) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRunRef.current) {
            hasAutoRunRef.current = true
            setTimeout(() => runAutoDemo(), 500)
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

  const reset = () => {
    setTable(new Map())
    setKey('')
    setValue('')
    setHighlightedBucket(null)
    hasAutoRunRef.current = false
  }

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">Hash Table with Chaining</h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>

      <div className="flex gap-2 flex-wrap">
        <Input
          placeholder="Key"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          className="w-28 h-8"
        />
        <Input
          type="number"
          placeholder="Value"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-20 h-8"
        />
        <Button onClick={insert} size="sm" className="h-8">Insert</Button>
        <Button onClick={get} size="sm" variant="secondary" className="h-8">Get</Button>
        <Button onClick={remove} size="sm" variant="destructive" className="h-8">Delete</Button>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {Array.from({ length: 10 }, (_, i) => {
          const bucket = table.get(i) || []
          const isHighlighted = highlightedBucket === i

          return (
            <motion.div
              key={i}
              className={cn(
                "border rounded-lg p-2 min-h-[50px] transition-colors",
                isHighlighted
                  ? "bg-amber-100 dark:bg-amber-900/30 border-amber-500"
                  : "bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700"
              )}
              animate={{ scale: isHighlighted ? 1.02 : 1 }}
            >
              <div className="text-[10px] text-muted-foreground mb-1">#{i}</div>
              {bucket.map(([k, v], idx) => (
                <motion.div
                  key={idx}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-[10px] bg-indigo-500 text-white rounded px-1 py-0.5 mb-0.5 truncate"
                >
                  {k}: {v}
                </motion.div>
              ))}
            </motion.div>
          )
        })}
      </div>

      <div className="text-xs text-muted-foreground">
        Hash function: <code className="bg-muted px-1 rounded text-[10px]">hash(key) % 10</code>
      </div>
    </div>
  )
}
