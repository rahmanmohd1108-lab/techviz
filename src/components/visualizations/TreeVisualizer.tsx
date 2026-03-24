'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { RotateCcw } from 'lucide-react'

interface TreeNode {
  value: number
  left?: TreeNode
  right?: TreeNode
  x?: number
  y?: number
}

interface TreeVisualizerProps {
  autoRun?: boolean
  className?: string
}

// Sample BST defined outside component
const sampleTree: TreeNode = {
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

export function TreeVisualizer({ autoRun = true, className }: TreeVisualizerProps) {
  const [highlighted, setHighlighted] = useState<number[]>([])
  const [traversalOrder, setTraversalOrder] = useState<number[]>([])
  const [traversing, setTraversing] = useState(false)
  const [traversalType, setTraversalType] = useState<'inorder' | 'preorder' | 'postorder'>('inorder')
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)
  const traversingRef = useRef(false)

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  // Traversal functions defined as regular functions using refs for state
  const inorderTraversal = async (node?: TreeNode): Promise<void> => {
    if (!node || !traversingRef.current) return
    await inorderTraversal(node.left)
    if (!traversingRef.current) return
    setHighlighted([node.value])
    setTraversalOrder(prev => [...prev, node.value])
    await sleep(600)
    await inorderTraversal(node.right)
  }

  const preorderTraversal = async (node?: TreeNode): Promise<void> => {
    if (!node || !traversingRef.current) return
    setHighlighted([node.value])
    setTraversalOrder(prev => [...prev, node.value])
    await sleep(600)
    await preorderTraversal(node.left)
    await preorderTraversal(node.right)
  }

  const postorderTraversal = async (node?: TreeNode): Promise<void> => {
    if (!node || !traversingRef.current) return
    await postorderTraversal(node.left)
    await postorderTraversal(node.right)
    if (!traversingRef.current) return
    setHighlighted([node.value])
    setTraversalOrder(prev => [...prev, node.value])
    await sleep(600)
  }

  const startTraversal = async (type: 'inorder' | 'preorder' | 'postorder') => {
    setTraversing(true)
    traversingRef.current = true
    setTraversalOrder([])
    setHighlighted([])
    setTraversalType(type)

    switch (type) {
      case 'inorder':
        await inorderTraversal(sampleTree)
        break
      case 'preorder':
        await preorderTraversal(sampleTree)
        break
      case 'postorder':
        await postorderTraversal(sampleTree)
        break
    }

    setTraversing(false)
    traversingRef.current = false
    setHighlighted([])
  }

  const reset = () => {
    setTraversalOrder([])
    setHighlighted([])
    setTraversing(false)
    traversingRef.current = false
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
            setTimeout(() => startTraversal('inorder'), 500)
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

  // Render tree as SVG for better visualization
  const renderTree = () => {
    const nodePositions: { node: TreeNode; x: number; y: number }[] = []
    
    const calculatePositions = (node: TreeNode, x: number, y: number, spread: number) => {
      nodePositions.push({ node, x, y })
      if (node.left) calculatePositions(node.left, x - spread, y + 60, spread / 1.8)
      if (node.right) calculatePositions(node.right, x + spread, y + 60, spread / 1.8)
    }
    
    calculatePositions(sampleTree, 200, 40, 80)

    return (
      <svg width="400" height="220" className="w-full h-full">
        {/* Edges */}
        {nodePositions.map(({ node, x, y }) => (
          <g key={`edges-${node.value}`}>
            {node.left && (
              <motion.line
                x1={x}
                y1={y}
                x2={nodePositions.find(n => n.node.value === node.left!.value)?.x}
                y2={nodePositions.find(n => n.node.value === node.left!.value)?.y}
                stroke="#94a3b8"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5 }}
              />
            )}
            {node.right && (
              <motion.line
                x1={x}
                y1={y}
                x2={nodePositions.find(n => n.node.value === node.right!.value)?.x}
                y2={nodePositions.find(n => n.node.value === node.right!.value)?.y}
                stroke="#94a3b8"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5 }}
              />
            )}
          </g>
        ))}
        
        {/* Nodes */}
        {nodePositions.map(({ node, x, y }) => {
          const isHighlighted = highlighted.includes(node.value)
          const isVisited = traversalOrder.includes(node.value)
          
          return (
            <motion.g key={`node-${node.value}`}>
              <motion.circle
                cx={x}
                cy={y}
                r={20}
                fill={isHighlighted ? '#f59e0b' : isVisited ? '#10b981' : '#e2e8f0'}
                stroke={isHighlighted ? '#d97706' : isVisited ? '#059669' : '#94a3b8'}
                strokeWidth="2"
                animate={{ scale: isHighlighted ? 1.15 : 1 }}
                transition={{ duration: 0.2 }}
                style={{ transformOrigin: `${x}px ${y}px` }}
              />
              <text
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                className={cn(
                  "text-sm font-bold fill-current",
                  isHighlighted || isVisited ? "text-white" : "text-slate-700 dark:text-slate-300"
                )}
              >
                {node.value}
              </text>
            </motion.g>
          )
        })}
      </svg>
    )
  }

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">Binary Search Tree Traversal</h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>
      
      <div className="h-56 flex items-center justify-center bg-slate-50 dark:bg-slate-800/50 rounded-lg overflow-auto">
        {renderTree()}
      </div>
      
      <div className="flex items-center gap-2 flex-wrap">
        <Button 
          onClick={() => startTraversal('inorder')} 
          size="sm"
          disabled={traversing}
          variant={traversalType === 'inorder' && !traversing ? 'default' : 'outline'}
          className="h-8"
        >
          Inorder
        </Button>
        <Button 
          onClick={() => startTraversal('preorder')} 
          size="sm"
          disabled={traversing}
          variant={traversalType === 'preorder' && !traversing ? 'default' : 'outline'}
          className="h-8"
        >
          Preorder
        </Button>
        <Button 
          onClick={() => startTraversal('postorder')} 
          size="sm"
          disabled={traversing}
          variant={traversalType === 'postorder' && !traversing ? 'default' : 'outline'}
          className="h-8"
        >
          Postorder
        </Button>
      </div>
      
      {traversalOrder.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 p-2 bg-muted rounded"
        >
          <span className="text-xs text-muted-foreground">Order:</span>
          <div className="flex gap-1 flex-wrap">
            {traversalOrder.map((val, idx) => (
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
