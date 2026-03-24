'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { RotateCcw } from 'lucide-react'

// Transformer Architecture Visualizer
interface TransformerVisualizerProps {
  autoRun?: boolean
  className?: string
}

export function TransformerVisualizer({ autoRun = true, className }: TransformerVisualizerProps) {
  const [activeComponent, setActiveComponent] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRun = useRef(false)

  const components = [
    { id: 'input', name: 'Input Embedding', description: 'Converts tokens to dense vector representations', color: '#6366f1', icon: '📝' },
    { id: 'positional', name: 'Positional Encoding', description: 'Adds position information to embeddings using sin/cos functions', color: '#8b5cf6', icon: '📍' },
    { id: 'attention', name: 'Multi-Head Attention', description: 'Computes attention weights: Attention(Q,K,V) = softmax(QKᵀ/√d)V', color: '#f59e0b', icon: '👁️' },
    { id: 'ffn', name: 'Feed Forward Network', description: 'Two-layer MLP with ReLU activation: FFN(x) = ReLU(xW₁+b₁)W₂+b₂', color: '#10b981', icon: '⚡' },
    { id: 'output', name: 'Output Layer', description: 'Projects to vocabulary for next-token prediction', color: '#ef4444', icon: '🎯' }
  ]

  const animateComponents = useCallback(async () => {
    for (const comp of components) {
      setActiveComponent(comp.id)
      await new Promise(r => setTimeout(r, 600))
    }
    setActiveComponent('')
  }, [])

  const reset = useCallback(() => {
    setActiveComponent('')
    hasAutoRun.current = false
  }, [])

  useEffect(() => {
    if (!autoRun || hasAutoRun.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRun.current) {
            hasAutoRun.current = true
            animateComponents()
          }
        })
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [autoRun, animateComponents])

  const currentComponent = components.find(c => c.id === activeComponent)

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">Transformer Architecture</h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>

      <div className="flex gap-3">
        {/* Architecture diagram */}
        <div className="flex flex-col gap-1">
          {components.map((comp) => (
            <motion.div
              key={comp.id}
              className={cn(
                "w-28 h-12 flex items-center justify-center text-[10px] font-medium rounded cursor-pointer transition-all",
                activeComponent === comp.id ? "ring-2 ring-offset-1" : "opacity-80"
              )}
              style={{ backgroundColor: comp.color, color: 'white' }}
              onClick={() => setActiveComponent(comp.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              animate={{ scale: activeComponent === comp.id ? 1.05 : 1 }}
            >
              <span className="mr-1">{comp.icon}</span>
              {comp.name.split(' ')[0]}
            </motion.div>
          ))}
        </div>

        {/* Description panel */}
        <div className="flex-1 bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3">
          {currentComponent ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-2"
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{currentComponent.icon}</span>
                <h5 className="font-semibold text-sm">{currentComponent.name}</h5>
              </div>
              <p className="text-xs text-muted-foreground">{currentComponent.description}</p>
              {currentComponent.id === 'attention' && (
                <div className="mt-2 p-2 bg-white dark:bg-slate-700 rounded text-[10px]">
                  <code>Attention(Q, K, V) = softmax(QKᵀ/√dₖ)V</code>
                </div>
              )}
            </motion.div>
          ) : (
            <div className="h-full flex items-center justify-center text-xs text-muted-foreground">
              Click a component or wait for auto-animation
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// RAG Pipeline Visualizer
interface RAGPipelineVisualizerProps {
  autoRun?: boolean
  className?: string
}

export function RAGPipelineVisualizer({ autoRun = true, className }: RAGPipelineVisualizerProps) {
  const [activeStep, setActiveStep] = useState(-1)
  const [isAnimating, setIsAnimating] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRun = useRef(false)

  const steps = [
    { name: 'Query', icon: '❓', description: 'User submits a question' },
    { name: 'Embed', icon: '🔢', description: 'Convert query to vector embedding' },
    { name: 'Retrieve', icon: '🔍', description: 'Search vector database for similar documents' },
    { name: 'Context', icon: '📄', description: 'Gather relevant document chunks' },
    { name: 'Generate', icon: '🤖', description: 'LLM generates answer using context' },
    { name: 'Response', icon: '💬', description: 'Return answer to user' }
  ]

  const animatePipeline = useCallback(async () => {
    setIsAnimating(true)
    for (let i = 0; i < steps.length; i++) {
      setActiveStep(i)
      await new Promise(r => setTimeout(r, 700))
    }
    setIsAnimating(false)
  }, [steps.length])

  const reset = useCallback(() => {
    setActiveStep(-1)
    setIsAnimating(false)
    hasAutoRun.current = false
  }, [])

  useEffect(() => {
    if (!autoRun || hasAutoRun.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRun.current) {
            hasAutoRun.current = true
            animatePipeline()
          }
        })
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [autoRun, animatePipeline])

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">RAG Pipeline</h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {steps.map((step, idx) => (
          <motion.div
            key={step.name}
            className={cn(
              "p-3 rounded-lg border-2 cursor-pointer transition-all",
              activeStep === idx
                ? "border-amber-500 bg-amber-50 dark:bg-amber-900/30"
                : idx < activeStep
                  ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30"
                  : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50"
            )}
            onClick={() => setActiveStep(activeStep === idx ? -1 : idx)}
            whileHover={{ scale: 1.02 }}
            animate={{ scale: activeStep === idx ? 1.02 : 1 }}
          >
            <div className="text-xl mb-1">{step.icon}</div>
            <div className="font-medium text-xs">{step.name}</div>
            {activeStep === idx && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="text-[10px] text-muted-foreground mt-1"
              >
                {step.description}
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-1 text-[10px] text-muted-foreground">
        {steps.map((step, idx) => (
          <span key={step.name}>
            {step.name}
            {idx < steps.length - 1 && ' → '}
          </span>
        ))}
      </div>
    </div>
  )
}

// Workflow Automation Visualizer
interface WorkflowVisualizerProps {
  autoRun?: boolean
  className?: string
}

export function WorkflowVisualizer({ autoRun = true, className }: WorkflowVisualizerProps) {
  const [activeStep, setActiveStep] = useState(-1)
  const [isAnimating, setIsAnimating] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRun = useRef(false)

  const steps = [
    { id: 'trigger', name: 'Webhook', type: 'trigger', icon: '⚡' },
    { id: 'validate', name: 'Validate', type: 'action', icon: '✓' },
    { id: 'api', name: 'API Call', type: 'action', icon: '🔌' },
    { id: 'transform', name: 'Transform', type: 'action', icon: '🔄' },
    { id: 'database', name: 'Save DB', type: 'action', icon: '💾' },
    { id: 'notify', name: 'Notify', type: 'action', icon: '📧' }
  ]

  const runWorkflow = useCallback(async () => {
    setIsAnimating(true)
    for (let i = 0; i < steps.length; i++) {
      setActiveStep(i)
      await new Promise(r => setTimeout(r, 600))
    }
    setActiveStep(-1)
    setIsAnimating(false)
  }, [steps.length])

  const reset = useCallback(() => {
    setActiveStep(-1)
    setIsAnimating(false)
    hasAutoRun.current = false
  }, [])

  useEffect(() => {
    if (!autoRun || hasAutoRun.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRun.current) {
            hasAutoRun.current = true
            runWorkflow()
          }
        })
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [autoRun, runWorkflow])

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">N8N Workflow Automation</h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>

      <div className="flex items-center overflow-x-auto py-2 gap-1">
        {steps.map((step, idx) => (
          <motion.div
            key={step.id}
            className="flex items-center"
            animate={{ scale: activeStep === idx ? 1.05 : 1 }}
          >
            <motion.div
              className={cn(
                "flex flex-col items-center justify-center w-16 h-14 border-2 rounded-lg transition-all",
                activeStep === idx
                  ? "border-amber-500 bg-amber-50 dark:bg-amber-900/30"
                  : idx < activeStep
                    ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30"
                    : "border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800"
              )}
            >
              <span className="text-base">{step.icon}</span>
              <span className="text-[9px] font-medium">{step.name}</span>
            </motion.div>
            {idx < steps.length - 1 && (
              <div className="flex items-center mx-0.5">
                <div className="w-3 h-0.5 bg-slate-300 dark:bg-slate-600" />
                <div className="w-0 h-0 border-t-2 border-b-2 border-l-3 border-transparent border-l-slate-400" />
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <Button onClick={runWorkflow} size="sm" disabled={isAnimating} className="h-8">
          {isAnimating ? 'Running...' : 'Run Workflow'}
        </Button>
      </div>
    </div>
  )
}

// LangChain Components Visualizer
interface LangChainVisualizerProps {
  autoRun?: boolean
  className?: string
}

export function LangChainVisualizer({ autoRun = true, className }: LangChainVisualizerProps) {
  const [activeComponent, setActiveComponent] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAutoRun = useRef(false)

  const components = [
    { id: 'models', name: 'Models', icon: '🤖', description: 'LLM and Chat Model wrappers (OpenAI, Anthropic, etc.)' },
    { id: 'prompts', name: 'Prompts', icon: '📝', description: 'Template management and prompt engineering' },
    { id: 'chains', name: 'Chains', icon: '🔗', description: 'Sequence of calls to LLMs and other tools' },
    { id: 'agents', name: 'Agents', icon: '🎯', description: 'Dynamic decision-making using LLM to choose actions' },
    { id: 'memory', name: 'Memory', icon: '🧠', description: 'Persist state between calls in a chain or agent' },
    { id: 'tools', name: 'Tools', icon: '🔧', description: 'Functions that agents can call (search, calculator, etc.)' }
  ]

  const animateComponents = useCallback(async () => {
    for (const comp of components) {
      setActiveComponent(comp.id)
      await new Promise(r => setTimeout(r, 500))
    }
    setActiveComponent('')
  }, [])

  const reset = useCallback(() => {
    setActiveComponent('')
    hasAutoRun.current = false
  }, [])

  useEffect(() => {
    if (!autoRun || hasAutoRun.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRun.current) {
            hasAutoRun.current = true
            animateComponents()
          }
        })
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [autoRun, animateComponents])

  const currentComponent = components.find(c => c.id === activeComponent)

  return (
    <div ref={containerRef} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">LangChain Components</h4>
        <Button onClick={reset} size="sm" variant="ghost" className="h-8 w-8 p-0">
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {components.map((comp) => (
          <motion.div
            key={comp.id}
            className={cn(
              "p-3 rounded-lg border-2 cursor-pointer transition-all text-center",
              activeComponent === comp.id
                ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30"
                : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50"
            )}
            onClick={() => setActiveComponent(comp.id)}
            whileHover={{ scale: 1.02 }}
            animate={{ scale: activeComponent === comp.id ? 1.02 : 1 }}
          >
            <div className="text-2xl mb-1">{comp.icon}</div>
            <div className="font-medium text-xs">{comp.name}</div>
          </motion.div>
        ))}
      </div>

      {currentComponent && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 bg-muted rounded-lg"
        >
          <div className="flex items-center gap-2 mb-1">
            <span>{currentComponent.icon}</span>
            <span className="font-semibold text-sm">{currentComponent.name}</span>
          </div>
          <p className="text-xs text-muted-foreground">{currentComponent.description}</p>
        </motion.div>
      )}
    </div>
  )
}
