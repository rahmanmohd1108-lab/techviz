'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { RotateCcw, ArrowRight, ArrowLeft } from 'lucide-react'

interface NeuralNetworkVisualizerProps {
  autoRun?: boolean
  className?: string
}

const LAYERS = [4, 6, 6, 3] // Input, Hidden 1, Hidden 2, Output
const LAYER_LABELS = ['Input', 'Hidden 1', 'Hidden 2', 'Output']

export function NeuralNetworkVisualizer({ autoRun = true, className }: NeuralNetworkVisualizerProps) {
  const [activeNeurons, setActiveNeurons] = useState<number[]>([])
  const [activeConnections, setActiveConnections] = useState<string[]>([])
  const [isAnimating, setIsAnimating] = useState(false)
  const [forwardPass, setForwardPass] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRunRef = useRef(false)
  const forwardPassRef = useRef(true)

  // Update ref when state changes
  useEffect(() => {
    forwardPassRef.current = forwardPass
  }, [forwardPass])

  const startAnimation = async () => {
    setIsAnimating(true)
    setActiveNeurons([])
    setActiveConnections([])

    const isForward = forwardPassRef.current

    if (isForward) {
      // Forward pass animation
      for (let layerIdx = 0; layerIdx < LAYERS.length; layerIdx++) {
        const neurons = []
        for (let i = 0; i < LAYERS[layerIdx]; i++) {
          neurons.push(layerIdx * 10 + i)
        }
        setActiveNeurons(neurons)

        if (layerIdx < LAYERS.length - 1) {
          const connections: string[] = []
          for (let i = 0; i < LAYERS[layerIdx]; i++) {
            for (let j = 0; j < LAYERS[layerIdx + 1]; j++) {
              connections.push(`${layerIdx}-${i}-${layerIdx + 1}-${j}`)
            }
          }
          setActiveConnections(connections)
        }

        await new Promise(resolve => setTimeout(resolve, 700))
        setActiveConnections([])
      }
    } else {
      // Backward pass animation
      for (let layerIdx = LAYERS.length - 1; layerIdx >= 0; layerIdx--) {
        const neurons = []
        for (let i = 0; i < LAYERS[layerIdx]; i++) {
          neurons.push(layerIdx * 10 + i)
        }
        setActiveNeurons(neurons)

        if (layerIdx > 0) {
          const connections: string[] = []
          for (let i = 0; i < LAYERS[layerIdx]; i++) {
            for (let j = 0; j < LAYERS[layerIdx - 1]; j++) {
              connections.push(`${layerIdx - 1}-${j}-${layerIdx}-${i}`)
            }
          }
          setActiveConnections(connections)
        }

        await new Promise(resolve => setTimeout(resolve, 700))
        setActiveConnections([])
      }
    }

    setActiveNeurons([])
    setIsAnimating(false)
  }

  const reset = () => {
    setActiveNeurons([])
    setActiveConnections([])
    setIsAnimating(false)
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
            setTimeout(() => startAnimation(), 500)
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

  // Calculate positions
  const getLayerX = (layerIdx: number) => 40 + layerIdx * 80
  const getNeuronY = (layerIdx: number, neuronIdx: number) => {
    const layerSize = LAYERS[layerIdx]
    const totalHeight = 140
    const spacing = totalHeight / (layerSize + 1)
    return 10 + spacing * (neuronIdx + 1)
  }

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">Neural Network Architecture</h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>

      <div className="h-48 relative bg-slate-50 dark:bg-slate-800/50 rounded-lg overflow-hidden">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 340 160">
          {/* Draw connections */}
          {LAYERS.slice(0, -1).map((layerSize, layerIdx) => {
            const connections = []
            for (let i = 0; i < layerSize; i++) {
              for (let j = 0; j < LAYERS[layerIdx + 1]; j++) {
                const x1 = getLayerX(layerIdx)
                const y1 = getNeuronY(layerIdx, i)
                const x2 = getLayerX(layerIdx + 1)
                const y2 = getNeuronY(layerIdx + 1, j)

                const connectionId = `${layerIdx}-${i}-${layerIdx + 1}-${j}`
                const isActive = activeConnections.includes(connectionId)

                connections.push(
                  <motion.line
                    key={connectionId}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={isActive ? '#f59e0b' : '#cbd5e1'}
                    strokeWidth={isActive ? 2 : 0.5}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )
              }
            }
            return connections
          })}

          {/* Draw neurons */}
          {LAYERS.map((layerSize, layerIdx) =>
            Array.from({ length: layerSize }, (_, i) => {
              const neuronId = layerIdx * 10 + i
              const isActive = activeNeurons.includes(neuronId)
              const x = getLayerX(layerIdx)
              const y = getNeuronY(layerIdx, i)

              return (
                <motion.g key={`${layerIdx}-${i}`}>
                  <motion.circle
                    cx={x}
                    cy={y}
                    r={10}
                    fill={isActive ? '#f59e0b' : '#e2e8f0'}
                    stroke={isActive ? '#d97706' : '#94a3b8'}
                    strokeWidth={2}
                    animate={{ scale: isActive ? 1.2 : 1 }}
                    transition={{ duration: 0.2 }}
                    style={{ transformOrigin: `${x}px ${y}px` }}
                  />
                  {layerIdx === 0 && (
                    <text x={x} y={y} textAnchor="middle" dominantBaseline="central" className="text-[8px] fill-slate-600 dark:fill-slate-300">
                      x{i + 1}
                    </text>
                  )}
                  {layerIdx === LAYERS.length - 1 && (
                    <text x={x} y={y} textAnchor="middle" dominantBaseline="central" className="text-[8px] fill-slate-600 dark:fill-slate-300">
                      y{i + 1}
                    </text>
                  )}
                </motion.g>
              )
            })
          )}
        </svg>

        {/* Layer labels */}
        <div className="absolute bottom-1 left-0 right-0 flex justify-around text-[10px] text-muted-foreground">
          {LAYER_LABELS.map((label, idx) => (
            <span key={idx}>{label}</span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          onClick={() => setForwardPass(!forwardPass)}
          size="sm"
          variant="outline"
          disabled={isAnimating}
          className="h-8"
        >
          {forwardPass ? <ArrowRight className="h-3 w-3 mr-1" /> : <ArrowLeft className="h-3 w-3 mr-1" />}
          {forwardPass ? 'Forward' : 'Backward'}
        </Button>
        <Button onClick={startAnimation} size="sm" disabled={isAnimating} className="h-8">
          {isAnimating ? 'Running...' : forwardPass ? 'Run Forward Pass' : 'Run Backpropagation'}
        </Button>
      </div>
    </div>
  )
}
