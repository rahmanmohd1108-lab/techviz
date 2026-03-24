'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

// Neural Network Visualization
interface NeuralNetworkProps {
  className?: string
}

export function NeuralNetworkVisualization({ className }: NeuralNetworkProps) {
  const [activeNeurons, setActiveNeurons] = useState<number[]>([])
  const [activeConnections, setActiveConnections] = useState<string[]>([])
  const [isAnimating, setIsAnimating] = useState(false)
  const [forwardPass, setForwardPass] = useState(true)

  const layers = [4, 6, 6, 3] // Input, Hidden 1, Hidden 2, Output

  const startAnimation = async () => {
    setIsAnimating(true)
    setActiveNeurons([])
    setActiveConnections([])

    if (forwardPass) {
      // Forward pass animation
      for (let layerIdx = 0; layerIdx < layers.length; layerIdx++) {
        const neurons = []
        for (let i = 0; i < layers[layerIdx]; i++) {
          neurons.push(layerIdx * 10 + i)
        }
        setActiveNeurons(neurons)
        
        // Animate connections
        if (layerIdx < layers.length - 1) {
          const connections: string[] = []
          for (let i = 0; i < layers[layerIdx]; i++) {
            for (let j = 0; j < layers[layerIdx + 1]; j++) {
              connections.push(`${layerIdx}-${i}-${layerIdx + 1}-${j}`)
            }
          }
          setActiveConnections(connections)
        }
        
        await new Promise(resolve => setTimeout(resolve, 800))
        setActiveConnections([])
      }
    } else {
      // Backward pass animation (reversed)
      for (let layerIdx = layers.length - 1; layerIdx >= 0; layerIdx--) {
        const neurons = []
        for (let i = 0; i < layers[layerIdx]; i++) {
          neurons.push(layerIdx * 10 + i)
        }
        setActiveNeurons(neurons)
        
        if (layerIdx > 0) {
          const connections: string[] = []
          for (let i = 0; i < layers[layerIdx]; i++) {
            for (let j = 0; j < layers[layerIdx - 1]; j++) {
              connections.push(`${layerIdx - 1}-${j}-${layerIdx}-${i}`)
            }
          }
          setActiveConnections(connections)
        }
        
        await new Promise(resolve => setTimeout(resolve, 800))
        setActiveConnections([])
      }
    }

    setActiveNeurons([])
    setIsAnimating(false)
  }

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Neural Network Architecture</h3>
        <div className="flex items-center gap-2">
          <Button
            onClick={() => setForwardPass(!forwardPass)}
            size="sm"
            variant="outline"
            disabled={isAnimating}
          >
            {forwardPass ? 'Forward' : 'Backward'} Pass
          </Button>
          <Button onClick={startAnimation} size="sm" disabled={isAnimating}>
            {forwardPass ? 'Forward Pass' : 'Backpropagation'}
          </Button>
        </div>
      </div>
      
      <div className="h-64 relative bg-slate-50 dark:bg-slate-800/50 rounded-lg overflow-hidden">
        <svg className="absolute inset-0 w-full h-full">
          {/* Draw connections */}
          {layers.slice(0, -1).map((layerSize, layerIdx) => {
            const connections = []
            for (let i = 0; i < layerSize; i++) {
              for (let j = 0; j < layers[layerIdx + 1]; j++) {
                const x1 = 60 + layerIdx * 100
                const y1 = 30 + i * ((200) / (layerSize - 1 || 1))
                const x2 = 60 + (layerIdx + 1) * 100
                const y2 = 30 + j * ((200) / (layers[layerIdx + 1] - 1 || 1))
                
                const connectionId = `${layerIdx}-${i}-${layerIdx + 1}-${j}`
                const isActive = activeConnections.includes(connectionId)
                
                connections.push(
                  <motion.line
                    key={connectionId}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={isActive ? '#f59e0b' : '#94a3b8'}
                    strokeWidth={isActive ? 2 : 1}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )
              }
            }
            return connections
          })}
        </svg>
        
        {/* Draw neurons */}
        {layers.map((layerSize, layerIdx) => (
          <div
            key={layerIdx}
            className="absolute flex flex-col justify-around"
            style={{
              left: `${30 + layerIdx * 25}%`,
              top: '10%',
              height: '80%'
            }}
          >
            {Array.from({ length: layerSize }, (_, i) => {
              const neuronId = layerIdx * 10 + i
              const isActive = activeNeurons.includes(neuronId)
              
              return (
                <motion.div
                  key={i}
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors",
                    isActive
                      ? "bg-amber-500 border-amber-600 text-white"
                      : "bg-slate-100 dark:bg-slate-700 border-slate-300 dark:border-slate-500"
                  )}
                  animate={{ scale: isActive ? 1.2 : 1 }}
                />
              )
            })}
          </div>
        ))}
        
        {/* Layer labels */}
        <div className="absolute bottom-2 left-0 right-0 flex justify-around text-xs text-muted-foreground">
          <span>Input</span>
          <span>Hidden 1</span>
          <span>Hidden 2</span>
          <span>Output</span>
        </div>
      </div>
    </div>
  )
}

// Database Joins Visualization
interface DatabaseJoinsProps {
  className?: string
}

export function DatabaseJoins({ className }: DatabaseJoinsProps) {
  const [activeJoin, setActiveJoin] = useState<string>('inner')

  const joins = {
    inner: { label: 'INNER JOIN', description: 'Returns records that have matching values in both tables', color: '#10b981' },
    left: { label: 'LEFT JOIN', description: 'Returns all records from the left table and matched records from the right', color: '#3b82f6' },
    right: { label: 'RIGHT JOIN', description: 'Returns all records from the right table and matched records from the left', color: '#8b5cf6' },
    full: { label: 'FULL JOIN', description: 'Returns all records when there is a match in either left or right table', color: '#f59e0b' },
    cross: { label: 'CROSS JOIN', description: 'Returns the Cartesian product of both tables', color: '#ef4444' }
  }

  const getVennPaths = (type: string) => {
    const leftCenter = { x: 70, y: 60 }
    const rightCenter = { x: 110, y: 60 }
    const radius = 35
    
    switch (type) {
      case 'inner':
        return (
          <>
            <ellipse cx={leftCenter.x} cy={leftCenter.y} rx={radius} ry={radius} fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" opacity="0.5" />
            <ellipse cx={rightCenter.x} cy={rightCenter.y} rx={radius} ry={radius} fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" opacity="0.5" />
            <clipPath id="innerClip">
              <ellipse cx={leftCenter.x} cy={leftCenter.y} rx={radius} ry={radius} />
            </clipPath>
            <ellipse cx={rightCenter.x} cy={rightCenter.y} rx={radius} ry={radius} fill={joins.inner.color} clipPath="url(#innerClip)" />
          </>
        )
      case 'left':
        return (
          <>
            <ellipse cx={leftCenter.x} cy={leftCenter.y} rx={radius} ry={radius} fill={joins.left.color} stroke="#94a3b8" strokeWidth="2" />
            <ellipse cx={rightCenter.x} cy={rightCenter.y} rx={radius} ry={radius} fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" opacity="0.5" />
          </>
        )
      case 'right':
        return (
          <>
            <ellipse cx={leftCenter.x} cy={leftCenter.y} rx={radius} ry={radius} fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" opacity="0.5" />
            <ellipse cx={rightCenter.x} cy={rightCenter.y} rx={radius} ry={radius} fill={joins.right.color} stroke="#94a3b8" strokeWidth="2" />
          </>
        )
      case 'full':
        return (
          <>
            <ellipse cx={leftCenter.x} cy={leftCenter.y} rx={radius} ry={radius} fill={joins.full.color} stroke="#94a3b8" strokeWidth="2" />
            <ellipse cx={rightCenter.x} cy={rightCenter.y} rx={radius} ry={radius} fill={joins.full.color} stroke="#94a3b8" strokeWidth="2" />
          </>
        )
      case 'cross':
        return (
          <>
            <ellipse cx={leftCenter.x} cy={leftCenter.y} rx={radius} ry={radius} fill={joins.cross.color} stroke="#94a3b8" strokeWidth="2" />
            <ellipse cx={rightCenter.x} cy={rightCenter.y} rx={radius} ry={radius} fill={joins.cross.color} stroke="#94a3b8" strokeWidth="2" />
            <text x="90" y="40" className="text-xs fill-slate-500">×</text>
          </>
        )
      default:
        return null
    }
  }

  return (
    <div className={cn("space-y-4", className)}>
      <h3 className="text-lg font-semibold">SQL Joins Visualization</h3>
      
      <div className="flex flex-wrap gap-2">
        {Object.entries(joins).map(([key, { label }]) => (
          <Button
            key={key}
            onClick={() => setActiveJoin(key)}
            size="sm"
            variant={activeJoin === key ? 'default' : 'outline'}
          >
            {label}
          </Button>
        ))}
      </div>
      
      <div className="flex items-center gap-4">
        <div className="w-48 h-36 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
          <svg viewBox="0 0 180 120" className="w-full h-full">
            {getVennPaths(activeJoin)}
          </svg>
        </div>
        
        <div className="flex-1">
          <div className="font-semibold text-lg" style={{ color: joins[activeJoin as keyof typeof joins].color }}>
            {joins[activeJoin as keyof typeof joins].label}
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            {joins[activeJoin as keyof typeof joins].description}
          </p>
        </div>
      </div>
      
      <div className="flex gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-slate-300 dark:bg-slate-600" />
          <span>Table A</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-slate-300 dark:bg-slate-600" />
          <span>Table B</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: joins[activeJoin as keyof typeof joins].color }} />
          <span>Result</span>
        </div>
      </div>
    </div>
  )
}

// Activation Functions Visualization
interface ActivationFunctionsProps {
  className?: string
}

export function ActivationFunctions({ className }: ActivationFunctionsProps) {
  const [selectedFunction, setSelectedFunction] = useState<string>('relu')

  const functions = {
    relu: {
      name: 'ReLU',
      formula: 'f(x) = max(0, x)',
      color: '#10b981',
      points: Array.from({ length: 21 }, (_, i) => {
        const x = (i - 10) / 2
        return { x, y: Math.max(0, x) }
      })
    },
    sigmoid: {
      name: 'Sigmoid',
      formula: 'f(x) = 1 / (1 + e⁻ˣ)',
      color: '#3b82f6',
      points: Array.from({ length: 21 }, (_, i) => {
        const x = (i - 10) / 2
        return { x, y: 1 / (1 + Math.exp(-x)) }
      })
    },
    tanh: {
      name: 'Tanh',
      formula: 'f(x) = tanh(x)',
      color: '#8b5cf6',
      points: Array.from({ length: 21 }, (_, i) => {
        const x = (i - 10) / 2
        return { x, y: Math.tanh(x) }
      })
    },
    leaky_relu: {
      name: 'Leaky ReLU',
      formula: 'f(x) = max(0.01x, x)',
      color: '#f59e0b',
      points: Array.from({ length: 21 }, (_, i) => {
        const x = (i - 10) / 2
        return { x, y: x > 0 ? x : 0.01 * x }
      })
    },
    softmax: {
      name: 'Softmax',
      formula: 'f(xᵢ) = eˣⁱ / Σⱼeˣʲ',
      color: '#ef4444',
      points: Array.from({ length: 21 }, (_, i) => {
        const x = (i - 10) / 2
        return { x, y: 1 / (1 + Math.exp(-x)) } // Simplified visualization
      })
    }
  }

  const currentFunc = functions[selectedFunction as keyof typeof functions]
  
  const scaleX = (x: number) => 150 + x * 30
  const scaleY = (y: number) => 80 - y * 40

  return (
    <div className={cn("space-y-4", className)}>
      <h3 className="text-lg font-semibold">Activation Functions</h3>
      
      <div className="flex flex-wrap gap-2">
        {Object.entries(functions).map(([key, { name }]) => (
          <Button
            key={key}
            onClick={() => setSelectedFunction(key)}
            size="sm"
            variant={selectedFunction === key ? 'default' : 'outline'}
          >
            {name}
          </Button>
        ))}
      </div>
      
      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
        <svg viewBox="0 0 300 160" className="w-full h-40">
          {/* Grid lines */}
          <line x1="0" y1="80" x2="300" y2="80" stroke="#94a3b8" strokeWidth="1" />
          <line x1="150" y1="0" x2="150" y2="160" stroke="#94a3b8" strokeWidth="1" />
          
          {/* X axis labels */}
          <text x="10" y="95" className="text-xs fill-slate-500">-5</text>
          <text x="290" y="95" className="text-xs fill-slate-500">5</text>
          <text x="150" y="95" className="text-xs fill-slate-500">0</text>
          
          {/* Y axis labels */}
          <text x="155" y="20" className="text-xs fill-slate-500">2</text>
          <text x="155" y="150" className="text-xs fill-slate-500">-2</text>
          
          {/* Function curve */}
          <motion.path
            d={`M ${currentFunc.points.map(p => `${scaleX(p.x)},${scaleY(p.y)}`).join(' L ')}`}
            fill="none"
            stroke={currentFunc.color}
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1 }}
          />
        </svg>
      </div>
      
      <div className="flex items-center gap-2">
        <div className="w-4 h-1 rounded" style={{ backgroundColor: currentFunc.color }} />
        <span className="font-medium">{currentFunc.name}:</span>
        <code className="text-sm bg-muted px-2 py-1 rounded">{currentFunc.formula}</code>
      </div>
    </div>
  )
}

// OOP Principles Visualization
interface OOPVisualizationProps {
  className?: string
}

export function OOPVisualization({ className }: OOPVisualizationProps) {
  const [activePrinciple, setActivePrinciple] = useState<string>('encapsulation')

  const principles = {
    encapsulation: {
      name: 'Encapsulation',
      icon: '🔒',
      description: 'Bundling data and methods that operate on the data within a single unit (class), hiding internal state.',
      example: `class BankAccount {
  private balance: number = 0;
  
  deposit(amount: number) {
    if (amount > 0) {
      this.balance += amount;
    }
  }
  
  getBalance(): number {
    return this.balance;
  }
}`
    },
    inheritance: {
      name: 'Inheritance',
      icon: '🌳',
      description: 'A mechanism where a new class inherits properties and behaviors from an existing class.',
      example: `class Animal {
  speak(): void {
    console.log("Some sound");
  }
}

class Dog extends Animal {
  speak(): void {
    console.log("Woof!");
  }
}`
    },
    polymorphism: {
      name: 'Polymorphism',
      icon: '🔄',
      description: 'The ability of objects to take on many forms. Same interface, different implementations.',
      example: `interface Shape {
  area(): number;
}

class Circle implements Shape {
  area(): number {
    return Math.PI * this.r ** 2;
  }
}

class Square implements Shape {
  area(): number {
    return this.side ** 2;
  }
}`
    },
    abstraction: {
      name: 'Abstraction',
      icon: '🎯',
      description: 'Hiding complex implementation details and showing only essential features of an object.',
      example: `abstract class Vehicle {
  abstract start(): void;
  
  drive(): void {
    this.start();
    console.log("Driving...");
  }
}

class Car extends Vehicle {
  start(): void {
    console.log("Engine started");
  }
}`
    }
  }

  return (
    <div className={cn("space-y-4", className)}>
      <h3 className="text-lg font-semibold">OOP Principles</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {Object.entries(principles).map(([key, { name, icon }]) => (
          <Button
            key={key}
            onClick={() => setActivePrinciple(key)}
            size="sm"
            variant={activePrinciple === key ? 'default' : 'outline'}
            className="justify-start"
          >
            <span className="mr-2">{icon}</span>
            {name}
          </Button>
        ))}
      </div>
      
      {(() => {
        const principle = principles[activePrinciple as keyof typeof principles]
        return (
          <motion.div
            key={activePrinciple}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">{principle.icon}</span>
                  {principle.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{principle.description}</p>
              </CardContent>
            </Card>
            
            <div className="bg-slate-900 rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm text-slate-300">
                <code>{principle.example}</code>
              </pre>
            </div>
          </motion.div>
        )
      })()}
    </div>
  )
}

// Design Patterns Visualization
interface DesignPatternsProps {
  className?: string
}

export function DesignPatterns({ className }: DesignPatternsProps) {
  const [selectedPattern, setSelectedPattern] = useState<string>('singleton')

  const patterns = {
    singleton: {
      name: 'Singleton',
      category: 'Creational',
      description: 'Ensures a class has only one instance and provides a global point of access.',
      diagram: 'single-box'
    },
    factory: {
      name: 'Factory Method',
      category: 'Creational',
      description: 'Defines an interface for creating objects, letting subclasses decide which class to instantiate.',
      diagram: 'factory'
    },
    observer: {
      name: 'Observer',
      category: 'Behavioral',
      description: 'Defines a one-to-many dependency between objects so that when one changes state, all dependents are notified.',
      diagram: 'observer'
    },
    strategy: {
      name: 'Strategy',
      category: 'Behavioral',
      description: 'Defines a family of algorithms, encapsulates each one, and makes them interchangeable.',
      diagram: 'strategy'
    },
    decorator: {
      name: 'Decorator',
      category: 'Structural',
      description: 'Attaches additional responsibilities to an object dynamically. Provides flexible alternative to subclassing.',
      diagram: 'decorator'
    }
  }

  const renderDiagram = (type: string) => {
    switch (type) {
      case 'single-box':
        return (
          <div className="flex flex-col items-center gap-2">
            <div className="w-32 h-20 border-2 border-indigo-500 rounded-lg flex items-center justify-center bg-indigo-50 dark:bg-indigo-900/30">
              <span className="font-bold">Singleton</span>
            </div>
            <div className="flex gap-4">
              <div className="w-16 h-16 border rounded bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-xs">Client A</div>
              <div className="flex items-center">
                <div className="w-8 h-0.5 bg-slate-400" />
                <div className="w-0 h-0 border-t-4 border-b-4 border-l-6 border-transparent border-l-slate-400" />
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-16 h-16 border rounded bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-xs">Client B</div>
              <div className="flex items-center">
                <div className="w-8 h-0.5 bg-slate-400" />
                <div className="w-0 h-0 border-t-4 border-b-4 border-l-6 border-transparent border-l-slate-400" />
              </div>
            </div>
          </div>
        )
      case 'factory':
        return (
          <div className="flex items-center gap-8">
            <div className="w-24 h-16 border-2 border-indigo-500 rounded-lg flex items-center justify-center bg-indigo-50 dark:bg-indigo-900/30 text-sm">
              Creator
            </div>
            <div className="text-2xl">→</div>
            <div className="w-24 h-16 border-2 border-emerald-500 rounded-lg flex items-center justify-center bg-emerald-50 dark:bg-emerald-900/30 text-sm">
              Factory
            </div>
            <div className="text-2xl">→</div>
            <div className="flex flex-col gap-2">
              <div className="w-20 h-10 border rounded bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-xs">Product A</div>
              <div className="w-20 h-10 border rounded bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-xs">Product B</div>
            </div>
          </div>
        )
      case 'observer':
        return (
          <div className="flex items-center gap-8">
            <div className="w-24 h-16 border-2 border-indigo-500 rounded-lg flex items-center justify-center bg-indigo-50 dark:bg-indigo-900/30 text-sm">
              Subject
            </div>
            <div className="text-2xl"> notify </div>
            <div className="flex flex-col gap-2">
              <div className="w-20 h-10 border rounded bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-xs">Observer 1</div>
              <div className="w-20 h-10 border rounded bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-xs">Observer 2</div>
              <div className="w-20 h-10 border rounded bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-xs">Observer 3</div>
            </div>
          </div>
        )
      case 'strategy':
        return (
          <div className="flex flex-col items-center gap-4">
            <div className="w-24 h-16 border-2 border-indigo-500 rounded-lg flex items-center justify-center bg-indigo-50 dark:bg-indigo-900/30 text-sm">
              Context
            </div>
            <div className="text-lg">uses</div>
            <div className="flex gap-4">
              <div className="w-20 h-12 border rounded bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-xs">Strategy A</div>
              <div className="w-20 h-12 border rounded bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-xs">Strategy B</div>
            </div>
          </div>
        )
      case 'decorator':
        return (
          <div className="flex items-center gap-2">
            <div className="w-16 h-12 border-2 border-slate-400 rounded flex items-center justify-center text-xs">Core</div>
            <div className="w-20 h-16 border-2 border-dashed border-emerald-500 rounded flex items-center justify-center text-xs bg-emerald-50/50 dark:bg-emerald-900/20">Decorator 1</div>
            <div className="w-24 h-20 border-2 border-dashed border-amber-500 rounded flex items-center justify-center text-xs bg-amber-50/50 dark:bg-amber-900/20">Decorator 2</div>
          </div>
        )
      default:
        return null
    }
  }

  const currentPattern = patterns[selectedPattern as keyof typeof patterns]

  return (
    <div className={cn("space-y-4", className)}>
      <h3 className="text-lg font-semibold">Design Patterns</h3>
      
      <Tabs value={selectedPattern} onValueChange={setSelectedPattern}>
        <TabsList className="flex flex-wrap h-auto gap-1 bg-transparent">
          {Object.entries(patterns).map(([key, { name }]) => (
            <TabsTrigger key={key} value={key} className="data-[state=active]:bg-indigo-500 data-[state=active]:text-white">
              {name}
            </TabsTrigger>
          ))}
        </TabsList>
        
        {Object.entries(patterns).map(([key, pattern]) => (
          <TabsContent key={key} value={key} className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-sm px-2 py-1 bg-muted rounded">{pattern.category}</span>
              <span className="text-lg font-bold">{pattern.name}</span>
            </div>
            <p className="text-muted-foreground">{pattern.description}</p>
            
            <div className="flex justify-center py-6 bg-slate-50 dark:bg-slate-800/50 rounded-lg overflow-x-auto">
              {renderDiagram(pattern.diagram)}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

// ML Algorithms Visualization
interface MLAlgorithmsProps {
  className?: string
}

export function MLAlgorithms({ className }: MLAlgorithmsProps) {
  const [selectedAlgo, setSelectedAlgo] = useState<string>('linear-regression')

  const algorithms = {
    'linear-regression': {
      name: 'Linear Regression',
      type: 'Supervised',
      description: 'Finds the best fit line through data points by minimizing the sum of squared distances.',
      visualization: 'line'
    },
    'decision-tree': {
      name: 'Decision Tree',
      type: 'Supervised',
      description: 'Splits data based on feature values to create a tree-like model of decisions.',
      visualization: 'tree'
    },
    'k-means': {
      name: 'K-Means Clustering',
      type: 'Unsupervised',
      description: 'Groups data points into K clusters based on similarity.',
      visualization: 'clusters'
    },
    'svm': {
      name: 'Support Vector Machine',
      type: 'Supervised',
      description: 'Finds the optimal hyperplane that separates different classes.',
      visualization: 'hyperplane'
    }
  }

  const renderVisualization = (type: string) => {
    switch (type) {
      case 'line':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-40">
            {/* Data points */}
            {[10, 25, 35, 50, 65, 75, 90, 100, 115, 130, 145].map((y, i) => (
              <circle key={i} cx={20 + i * 15} cy={y + Math.random() * 20} r="4" fill="#6366f1" />
            ))}
            {/* Regression line */}
            <line x1="20" y1="140" x2="180" y2="10" stroke="#10b981" strokeWidth="2" strokeDasharray="5,5" />
          </svg>
        )
      case 'tree':
        return (
          <div className="flex flex-col items-center gap-2">
            <div className="w-20 h-10 border-2 border-indigo-500 rounded flex items-center justify-center text-sm bg-indigo-50 dark:bg-indigo-900/30">
              Feature?
            </div>
            <div className="flex gap-8">
              <div className="flex flex-col items-center gap-1">
                <div className="text-xs">Yes</div>
                <div className="w-16 h-8 border rounded flex items-center justify-center text-xs bg-emerald-100 dark:bg-emerald-900/30">Class A</div>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="text-xs">No</div>
                <div className="w-16 h-8 border rounded flex items-center justify-center text-xs bg-amber-100 dark:bg-amber-900/30">Class B</div>
              </div>
            </div>
          </div>
        )
      case 'clusters':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-40">
            {/* Cluster 1 */}
            {Array.from({ length: 8 }, (_, i) => (
              <circle key={`c1-${i}`} cx={40 + Math.random() * 30} cy={40 + Math.random() * 30} r="4" fill="#10b981" />
            ))}
            {/* Cluster 2 */}
            {Array.from({ length: 8 }, (_, i) => (
              <circle key={`c2-${i}`} cx={130 + Math.random() * 30} cy={30 + Math.random() * 30} r="4" fill="#3b82f6" />
            ))}
            {/* Cluster 3 */}
            {Array.from({ length: 8 }, (_, i) => (
              <circle key={`c3-${i}`} cx={90 + Math.random() * 30} cy={100 + Math.random() * 30} r="4" fill="#f59e0b" />
            ))}
            {/* Centroids */}
            <circle cx="55" cy="55" r="6" fill="#10b981" stroke="#000" strokeWidth="2" />
            <circle cx="145" cy="45" r="6" fill="#3b82f6" stroke="#000" strokeWidth="2" />
            <circle cx="105" cy="115" r="6" fill="#f59e0b" stroke="#000" strokeWidth="2" />
          </svg>
        )
      case 'hyperplane':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-40">
            {/* Class 1 points */}
            {Array.from({ length: 8 }, (_, i) => (
              <circle key={`p1-${i}`} cx={30 + Math.random() * 40} cy={20 + Math.random() * 50} r="4" fill="#10b981" />
            ))}
            {/* Class 2 points */}
            {Array.from({ length: 8 }, (_, i) => (
              <circle key={`p2-${i}`} cx={130 + Math.random() * 40} cy={80 + Math.random() * 50} r="4" fill="#ef4444" />
            ))}
            {/* Hyperplane */}
            <line x1="20" y1="140" x2="180" y2="10" stroke="#6366f1" strokeWidth="2" />
            {/* Margin */}
            <line x1="40" y1="140" x2="200" y2="10" stroke="#6366f1" strokeWidth="1" strokeDasharray="4,4" opacity="0.5" />
            <line x1="0" y1="140" x2="160" y2="10" stroke="#6366f1" strokeWidth="1" strokeDasharray="4,4" opacity="0.5" />
          </svg>
        )
      default:
        return null
    }
  }

  const currentAlgo = algorithms[selectedAlgo as keyof typeof algorithms]

  return (
    <div className={cn("space-y-4", className)}>
      <h3 className="text-lg font-semibold">ML Algorithms</h3>
      
      <div className="flex flex-wrap gap-2">
        {Object.entries(algorithms).map(([key, { name }]) => (
          <Button
            key={key}
            onClick={() => setSelectedAlgo(key)}
            size="sm"
            variant={selectedAlgo === key ? 'default' : 'outline'}
          >
            {name}
          </Button>
        ))}
      </div>
      
      <div className="flex items-center gap-2">
        <span className="text-sm px-2 py-1 bg-muted rounded">{currentAlgo.type}</span>
        <span className="text-lg font-bold">{currentAlgo.name}</span>
      </div>
      
      <p className="text-muted-foreground">{currentAlgo.description}</p>
      
      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
        {renderVisualization(currentAlgo.visualization)}
      </div>
    </div>
  )
}

// Workflow Automation Visualization
interface WorkflowVisualizerProps {
  className?: string
}

export function WorkflowVisualizer({ className }: WorkflowVisualizerProps) {
  const [activeStep, setActiveStep] = useState<number>(-1)
  const [isRunning, setIsRunning] = useState(false)

  const steps = [
    { id: 'trigger', name: 'Webhook Trigger', type: 'trigger', icon: '⚡' },
    { id: 'validate', name: 'Validate Input', type: 'action', icon: '✓' },
    { id: 'api', name: 'API Call', type: 'action', icon: '🔌' },
    { id: 'transform', name: 'Transform Data', type: 'action', icon: '🔄' },
    { id: 'database', name: 'Save to DB', type: 'action', icon: '💾' },
    { id: 'notify', name: 'Send Notification', type: 'action', icon: '📧' }
  ]

  const runWorkflow = async () => {
    setIsRunning(true)
    for (let i = 0; i < steps.length; i++) {
      setActiveStep(i)
      await new Promise(resolve => setTimeout(resolve, 800))
    }
    setActiveStep(-1)
    setIsRunning(false)
  }

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">N8N Workflow Example</h3>
        <Button onClick={runWorkflow} size="sm" disabled={isRunning}>
          {isRunning ? 'Running...' : 'Run Workflow'}
        </Button>
      </div>
      
      <div className="flex items-center overflow-x-auto py-4 gap-2">
        {steps.map((step, idx) => (
          <motion.div
            key={step.id}
            className="flex items-center"
            animate={{ scale: activeStep === idx ? 1.05 : 1 }}
          >
            <div
              className={cn(
                "flex flex-col items-center justify-center w-24 h-20 border-2 rounded-lg transition-all",
                activeStep === idx
                  ? "border-amber-500 bg-amber-50 dark:bg-amber-900/30"
                  : idx < activeStep
                    ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30"
                    : "border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800"
              )}
            >
              <span className="text-xl mb-1">{step.icon}</span>
              <span className="text-xs text-center px-1">{step.name}</span>
            </div>
            {idx < steps.length - 1 && (
              <div className="w-4 flex items-center justify-center">
                <div className="w-4 h-0.5 bg-slate-300 dark:bg-slate-600" />
                <div className="w-0 h-0 border-t-4 border-b-4 border-l-6 border-transparent border-l-slate-300 dark:border-l-slate-600" />
              </div>
            )}
          </motion.div>
        ))}
      </div>
      
      <div className="text-sm text-muted-foreground">
        <span className="font-medium">Workflow:</span> Trigger → Validate → API → Transform → Database → Notify
      </div>
    </div>
  )
}

// Transformer Architecture Visualization
interface TransformerArchProps {
  className?: string
}

export function TransformerArchitecture({ className }: TransformerArchProps) {
  const [activeComponent, setActiveComponent] = useState<string>('')

  const components = [
    { id: 'input', name: 'Input Embedding', description: 'Converts tokens to vector representations', color: '#6366f1' },
    { id: 'positional', name: 'Positional Encoding', description: 'Adds position information to embeddings', color: '#8b5cf6' },
    { id: 'attention', name: 'Multi-Head Attention', description: 'Computes attention weights across all positions', color: '#f59e0b' },
    { id: 'ffn', name: 'Feed Forward Network', description: 'Processes attended representations', color: '#10b981' },
    { id: 'output', name: 'Output Layer', description: 'Projects to vocabulary for prediction', color: '#ef4444' }
  ]

  return (
    <div className={cn("space-y-4", className)}>
      <h3 className="text-lg font-semibold">Transformer Architecture</h3>
      
      <div className="flex gap-4">
        <div className="flex flex-col gap-2">
          {components.map((comp, idx) => (
            <motion.div
              key={comp.id}
              className={cn(
                "w-32 h-16 flex items-center justify-center text-xs font-medium rounded-lg cursor-pointer transition-all",
                activeComponent === comp.id ? "ring-2 ring-offset-2" : ""
              )}
              style={{ backgroundColor: comp.color, color: 'white' }}
              onClick={() => setActiveComponent(comp.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {comp.name}
            </motion.div>
          ))}
        </div>
        
        <div className="flex-1 bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
          {activeComponent ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-2"
            >
              <h4 className="font-semibold text-lg">
                {components.find(c => c.id === activeComponent)?.name}
              </h4>
              <p className="text-muted-foreground">
                {components.find(c => c.id === activeComponent)?.description}
              </p>
              
              {activeComponent === 'attention' && (
                <div className="mt-4 p-3 bg-white dark:bg-slate-700 rounded">
                  <div className="text-sm font-medium mb-2">Attention Formula:</div>
                  <code className="text-sm">Attention(Q, K, V) = softmax(QKᵀ/√dₖ)V</code>
                </div>
              )}
            </motion.div>
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              Click a component to learn more
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// RAG Pipeline Visualization
interface RAGPipelineProps {
  className?: string
}

export function RAGPipeline({ className }: RAGPipelineProps) {
  const [activeStep, setActiveStep] = useState<number>(-1)

  const steps = [
    { name: 'Query', icon: '❓', description: 'User submits a question' },
    { name: 'Embed', icon: '🔢', description: 'Convert query to vector' },
    { name: 'Retrieve', icon: '🔍', description: 'Search vector database' },
    { name: 'Context', icon: '📄', description: 'Gather relevant documents' },
    { name: 'Generate', icon: '🤖', description: 'LLM generates answer' },
    { name: 'Response', icon: '💬', description: 'Return answer to user' }
  ]

  return (
    <div className={cn("space-y-4", className)}>
      <h3 className="text-lg font-semibold">RAG Pipeline</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {steps.map((step, idx) => (
          <motion.div
            key={step.name}
            className={cn(
              "p-4 rounded-lg border-2 cursor-pointer transition-all",
              activeStep === idx
                ? "border-amber-500 bg-amber-50 dark:bg-amber-900/30"
                : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50"
            )}
            onClick={() => setActiveStep(activeStep === idx ? -1 : idx)}
            whileHover={{ scale: 1.02 }}
          >
            <div className="text-2xl mb-2">{step.icon}</div>
            <div className="font-medium">{step.name}</div>
            {activeStep === idx && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="text-sm text-muted-foreground mt-2"
              >
                {step.description}
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
      
      <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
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
