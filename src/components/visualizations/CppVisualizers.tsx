'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

// ============= POINTER VISUALIZER =============
export function PointerVisualizer() {
  const [step, setStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  
  const steps = [
    { 
      title: 'Declare Variable',
      description: 'int x = 42; creates a variable in memory',
      memory: [{ name: 'x', value: 42, address: '0x1000', highlight: true }]
    },
    { 
      title: 'Declare Pointer',
      description: 'int* ptr = &x; ptr stores the address of x',
      memory: [
        { name: 'x', value: 42, address: '0x1000', highlight: false },
        { name: 'ptr', value: '0x1000', address: '0x2000', highlight: true, pointsTo: 'x' }
      ]
    },
    { 
      title: 'Dereference',
      description: '*ptr gives the value at the address (42)',
      memory: [
        { name: 'x', value: 42, address: '0x1000', highlight: true },
        { name: 'ptr', value: '0x1000', address: '0x2000', highlight: false, pointsTo: 'x' }
      ]
    },
    { 
      title: 'Modify via Pointer',
      description: '*ptr = 100; changes x through the pointer',
      memory: [
        { name: 'x', value: 100, address: '0x1000', highlight: true },
        { name: 'ptr', value: '0x1000', address: '0x2000', highlight: false, pointsTo: 'x' }
      ]
    }
  ]
  
  useEffect(() => {
    if (!isPlaying) return
    const timer = setInterval(() => {
      setStep(s => (s + 1) % steps.length)
    }, 2500)
    return () => clearInterval(timer)
  }, [isPlaying, steps.length])
  
  const currentStep = steps[step]
  
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium">{currentStep.title}</h3>
        <Button size="sm" variant="outline" onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? 'Pause' : 'Play'}
        </Button>
      </div>
      
      <p className="text-xs text-muted-foreground">{currentStep.description}</p>
      
      <div className="bg-slate-900 rounded-lg p-4 space-y-3">
        <div className="text-xs text-slate-400 mb-2">Memory Layout</div>
        <div className="grid gap-3">
          {currentStep.memory.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={cn(
                "flex items-center gap-4 p-3 rounded-lg border-2",
                item.highlight ? "border-violet-500 bg-violet-500/10" : "border-slate-700 bg-slate-800"
              )}
            >
              <div className="text-xs text-slate-400 w-16">{item.address}</div>
              <div className="flex-1">
                <div className="text-sm font-medium text-white">{item.name}</div>
                <div className="text-xs text-slate-400">
                  {item.name === 'ptr' ? `→ ${item.value}` : `= ${item.value}`}
                </div>
              </div>
              {item.pointsTo && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-violet-400"
                >
                  → {item.pointsTo}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
      
      <div className="flex gap-1 justify-center">
        {steps.map((_, idx) => (
          <div
            key={idx}
            className={cn(
              "w-2 h-2 rounded-full cursor-pointer transition-colors",
              idx === step ? "bg-violet-500" : "bg-slate-300"
            )}
            onClick={() => setStep(idx)}
          />
        ))}
      </div>
    </div>
  )
}

// ============= MEMORY LAYOUT VISUALIZER =============
export function MemoryLayoutVisualizer() {
  const [segments] = useState([
    { name: 'Stack', size: 'Grows down', color: 'bg-blue-500', desc: 'Local variables, function calls', direction: '↓' },
    { name: 'Heap', size: 'Grows up', color: 'bg-green-500', desc: 'Dynamic allocation (new/delete)', direction: '↑' },
    { name: 'BSS', size: 'Uninitialized', color: 'bg-yellow-500', desc: 'Uninitialized global/static vars', direction: '' },
    { name: 'Data', size: 'Initialized', color: 'bg-orange-500', desc: 'Initialized global/static vars', direction: '' },
    { name: 'Text/Code', size: 'Read-only', color: 'bg-purple-500', desc: 'Program instructions', direction: '' }
  ])
  
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium">C++ Memory Segments</h3>
      <div className="bg-slate-900 rounded-lg p-4">
        <div className="space-y-2">
          {segments.map((seg, idx) => (
            <motion.div
              key={seg.name}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className={cn("w-4 h-12 rounded", seg.color)} />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-white">{seg.name}</span>
                  {seg.direction && (
                    <motion.span
                      animate={{ y: seg.direction === '↓' ? [0, 5, 0] : [0, -5, 0] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                      className="text-slate-400"
                    >
                      {seg.direction}
                    </motion.span>
                  )}
                </div>
                <div className="text-xs text-slate-400">{seg.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ============= SMART POINTER VISUALIZER =============
export function SmartPointerVisualizer() {
  const [type, setType] = useState<'unique' | 'shared' | 'weak'>('unique')
  const [refCount, setRefCount] = useState(1)
  
  useEffect(() => {
    if (type === 'shared') {
      const interval = setInterval(() => {
        setRefCount(c => c >= 3 ? 1 : c + 1)
      }, 2000)
      return () => clearInterval(interval)
    }
  }, [type])
  
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {['unique', 'shared', 'weak'].map(t => (
          <Button
            key={t}
            size="sm"
            variant={type === t ? 'default' : 'outline'}
            onClick={() => setType(t as any)}
            className="capitalize"
          >
            {t}_ptr
          </Button>
        ))}
      </div>
      
      <div className="bg-slate-900 rounded-lg p-4">
        <AnimatePresence mode="wait">
          {type === 'unique' && (
            <motion.div
              key="unique"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              <div className="text-sm text-violet-400">std::unique_ptr</div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-violet-500/20 border-2 border-violet-500 rounded-lg">
                  <div className="text-xs text-slate-400">unique_ptr</div>
                  <div className="text-white font-mono">ptr</div>
                </div>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="text-violet-400"
                >
                  →
                </motion.div>
                <div className="p-3 bg-blue-500/20 border-2 border-blue-500 rounded-lg">
                  <div className="text-xs text-slate-400">Object</div>
                  <div className="text-white font-mono">data</div>
                </div>
              </div>
              <p className="text-xs text-slate-400">Exclusive ownership. Cannot be copied, only moved.</p>
            </motion.div>
          )}
          
          {type === 'shared' && (
            <motion.div
              key="shared"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              <div className="text-sm text-emerald-400">std::shared_ptr</div>
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  {Array.from({ length: refCount }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="p-2 bg-emerald-500/20 border border-emerald-500 rounded text-xs"
                    >
                      ptr{i + 1}
                    </motion.div>
                  ))}
                </div>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="text-emerald-400"
                >
                  →
                </motion.div>
                <div className="p-3 bg-blue-500/20 border-2 border-blue-500 rounded-lg">
                  <div className="text-xs text-slate-400">Shared Object</div>
                  <div className="text-white font-mono">data</div>
                  <div className="text-xs text-emerald-400 mt-1">ref_count: {refCount}</div>
                </div>
              </div>
              <p className="text-xs text-slate-400">Shared ownership. Reference count tracks owners.</p>
            </motion.div>
          )}
          
          {type === 'weak' && (
            <motion.div
              key="weak"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              <div className="text-sm text-amber-400">std::weak_ptr</div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-amber-500/20 border-2 border-amber-500 border-dashed rounded-lg">
                  <div className="text-xs text-slate-400">weak_ptr</div>
                  <div className="text-white font-mono">observer</div>
                </div>
                <motion.div
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="text-amber-400"
                >
                  ⤏
                </motion.div>
                <div className="p-3 bg-blue-500/20 border-2 border-blue-500 rounded-lg">
                  <div className="text-xs text-slate-400">Object</div>
                  <div className="text-white font-mono">data</div>
                </div>
              </div>
              <p className="text-xs text-slate-400">Non-owning observer. Must lock() to access.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// ============= VIRTUAL FUNCTION VISUALIZER =============
export function VirtualFunctionVisualizer() {
  const [step, setStep] = useState(0)
  
  useEffect(() => {
    const timer = setInterval(() => {
      setStep(s => (s + 1) % 3)
    }, 2000)
    return () => clearInterval(timer)
  }, [])
  
  const classes = [
    { name: 'Base', method: 'virtual void draw()', vtable: ['Base::draw()'] },
    { name: 'Derived1', method: 'void draw() override', vtable: ['Derived1::draw()'], parent: 'Base' },
    { name: 'Derived2', method: 'void draw() override', vtable: ['Derived2::draw()'], parent: 'Base' }
  ]
  
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium">Virtual Function & VTable</h3>
      
      <div className="bg-slate-900 rounded-lg p-4">
        <div className="grid grid-cols-3 gap-4">
          {classes.map((cls, idx) => (
            <motion.div
              key={cls.name}
              animate={{
                scale: step === idx ? 1.05 : 1,
                borderColor: step === idx ? '#8b5cf6' : '#334155'
              }}
              className="border-2 border-slate-700 rounded-lg p-3"
            >
              <div className="text-sm font-medium text-white mb-2">{cls.name}</div>
              <div className="text-xs text-slate-400 mb-2 font-mono">{cls.method}</div>
              <div className="bg-slate-800 rounded p-2">
                <div className="text-xs text-violet-400 mb-1">vtable:</div>
                <div className="text-xs text-emerald-400 font-mono">{cls.vtable[0]}</div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 bg-violet-500/10 border border-violet-500 rounded-lg"
        >
          <div className="text-xs text-slate-400">Calling through Base pointer:</div>
          <div className="text-sm font-mono text-white mt-1">
            Base* obj = new {classes[step].name}();
          </div>
          <div className="text-sm font-mono text-emerald-400">
            obj-&gt;draw(); // Calls {classes[step].vtable[0]}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

// ============= TEMPLATE VISUALIZER =============
export function TemplateVisualizer() {
  const [types] = useState(['int', 'double', 'string', 'vector<int>'])
  const [activeType, setActiveType] = useState(0)
  
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveType(t => (t + 1) % types.length)
    }, 2000)
    return () => clearInterval(timer)
  }, [types.length])
  
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium">Template Instantiation</h3>
      
      <div className="bg-slate-900 rounded-lg p-4 font-mono text-sm">
        <div className="text-slate-400">// Template definition</div>
        <div className="text-violet-400">
          template &lt;<span className="text-emerald-400">typename</span> T&gt;
        </div>
        <div className="text-white">
          T maximum(T a, T b) {'{'}
        </div>
        <div className="pl-4 text-white">return (a &gt; b) ? a : b;</div>
        <div className="text-white">{'}'}</div>
        
        <div className="mt-4 text-slate-400">// Instantiated as:</div>
        <motion.div
          key={activeType}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-2 bg-violet-500/20 rounded mt-2"
        >
          <div className="text-emerald-400">
            maximum&lt;<span className="text-amber-400">{types[activeType]}</span>&gt;
          </div>
        </motion.div>
      </div>
      
      <div className="flex gap-2 justify-center">
        {types.map((t, idx) => (
          <div
            key={t}
            onClick={() => setActiveType(idx)}
            className={cn(
              "px-2 py-1 rounded text-xs cursor-pointer transition-colors",
              idx === activeType ? "bg-violet-500 text-white" : "bg-slate-200 dark:bg-slate-700"
            )}
          >
            {t}
          </div>
        ))}
      </div>
    </div>
  )
}

// ============= RAII VISUALIZER =============
export function RAIIVisualizer() {
  const [phase, setPhase] = useState(0)
  
  useEffect(() => {
    const timer = setInterval(() => {
      setPhase(p => (p + 1) % 4)
    }, 2000)
    return () => clearInterval(timer)
  }, [])
  
  const phases = [
    { title: 'Construction', desc: 'Resource acquired in constructor', color: 'bg-emerald-500', action: 'new int(42)' },
    { title: 'Usage', desc: 'Resource used throughout lifetime', color: 'bg-blue-500', action: '*ptr = 100' },
    { title: 'Scope Exit', desc: 'Destructor automatically called', color: 'bg-amber-500', action: '~unique_ptr()' },
    { title: 'Cleanup', desc: 'Resource released, no leaks', color: 'bg-violet-500', action: 'delete ptr' }
  ]
  
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium">RAII - Resource Acquisition Is Initialization</h3>
      
      <div className="bg-slate-900 rounded-lg p-4">
        <div className="flex justify-between">
          {phases.map((p, idx) => (
            <motion.div
              key={p.title}
              animate={{
                scale: phase === idx ? 1.1 : 1,
                opacity: phase === idx ? 1 : 0.5
              }}
              className="flex flex-col items-center gap-2"
            >
              <div className={cn("w-4 h-4 rounded-full", p.color)} />
              <div className="text-xs text-white">{p.title}</div>
              <div className="text-xs text-slate-400 font-mono">{p.action}</div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          key={phase}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-2 bg-slate-800 rounded text-xs text-center"
        >
          {phases[phase].desc}
        </motion.div>
      </div>
    </div>
  )
}

// ============= STL CONTAINER VISUALIZER =============
export function STLContainerVisualizer() {
  const [container, setContainer] = useState<'vector' | 'map' | 'set'>('vector')
  
  const containerData: Record<string, { desc: string; time: string; visual: React.ReactNode }> = {
    vector: {
      desc: 'Dynamic array with contiguous memory',
      time: 'Access: O(1), Insert End: O(1) amortized',
      visual: (
        <div className="flex gap-1">
          {[10, 20, 30, 40, 50].map((v, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="w-10 h-10 bg-blue-500/20 border border-blue-500 rounded flex items-center justify-center text-sm font-mono"
            >
              {v}
            </motion.div>
          ))}
        </div>
      )
    },
    map: {
      desc: 'Key-value pairs, ordered by key',
      time: 'Search/Insert: O(log n)',
      visual: (
        <div className="space-y-1">
          {[['a', 1], ['b', 2], ['c', 3]].map(([k, v], i) => (
            <motion.div
              key={k}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.15 }}
              className="flex items-center gap-2"
            >
              <span className="px-2 py-1 bg-violet-500/20 border border-violet-500 rounded text-xs font-mono">{k}</span>
              <span className="text-slate-400">→</span>
              <span className="px-2 py-1 bg-emerald-500/20 border border-emerald-500 rounded text-xs font-mono">{v}</span>
            </motion.div>
          ))}
        </div>
      )
    },
    set: {
      desc: 'Unique elements, ordered',
      time: 'Search/Insert: O(log n)',
      visual: (
        <div className="flex flex-wrap gap-2">
          {[3, 1, 4, 1, 5, 9, 2, 6].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b).map((v, i) => (
            <motion.div
              key={v}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: i * 0.1 }}
              className="w-8 h-8 bg-amber-500/20 border border-amber-500 rounded-full flex items-center justify-center text-sm font-mono"
            >
              {v}
            </motion.div>
          ))}
        </div>
      )
    }
  }
  
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {['vector', 'map', 'set'].map(c => (
          <Button
            key={c}
            size="sm"
            variant={container === c ? 'default' : 'outline'}
            onClick={() => setContainer(c as any)}
            className="font-mono"
          >
            std::{c}
          </Button>
        ))}
      </div>
      
      <motion.div
        key={container}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-900 rounded-lg p-4"
      >
        <div className="text-sm text-white mb-2">{containerData[container].desc}</div>
        <div className="text-xs text-slate-400 mb-3">{containerData[container].time}</div>
        {containerData[container].visual}
      </motion.div>
    </div>
  )
}

// ============= MOVE SEMANTICS VISUALIZER =============
export function MoveSemanticsVisualizer() {
  const [step, setStep] = useState(0)
  
  useEffect(() => {
    const timer = setInterval(() => {
      setStep(s => (s + 1) % 4)
    }, 2000)
    return () => clearInterval(timer)
  }, [])
  
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium">Move Semantics</h3>
      
      <div className="bg-slate-900 rounded-lg p-4">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-2"
            >
              <div className="text-xs text-slate-400">Copy (expensive for large objects)</div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-500/20 border border-blue-500 rounded">
                  <div className="text-xs text-slate-400">source</div>
                  <div className="font-mono text-sm">[1,2,3,...]</div>
                </div>
                <div className="text-slate-400">━━━copy━━━→</div>
                <div className="p-3 bg-emerald-500/20 border border-emerald-500 rounded">
                  <div className="text-xs text-slate-400">dest</div>
                  <div className="font-mono text-sm">[1,2,3,...]</div>
                </div>
              </div>
              <div className="text-xs text-red-400">O(n) - All elements copied</div>
            </motion.div>
          )}
          
          {step === 1 && (
            <motion.div
              key="1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-2"
            >
              <div className="text-xs text-slate-400">Move (transfer ownership)</div>
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{ opacity: 0.3 }}
                  className="p-3 bg-slate-700 border border-slate-600 rounded"
                >
                  <div className="text-xs text-slate-500">source</div>
                  <div className="font-mono text-sm text-slate-500">nullptr</div>
                </motion.div>
                <motion.div
                  initial={{ x: -50 }}
                  animate={{ x: 0 }}
                  className="text-emerald-400"
                >
                  ←━━move━━
                </motion.div>
                <div className="p-3 bg-emerald-500/20 border border-emerald-500 rounded">
                  <div className="text-xs text-slate-400">dest</div>
                  <div className="font-mono text-sm">[1,2,3,...]</div>
                </div>
              </div>
              <div className="text-xs text-emerald-400">O(1) - Pointer transferred</div>
            </motion.div>
          )}
          
          {step === 2 && (
            <motion.div
              key="2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-mono text-sm space-y-1"
            >
              <div className="text-violet-400">// Lvalue reference</div>
              <div className="text-white">void foo(std::vector&lt;int&gt;&amp; vec);</div>
              <div className="text-slate-400 mt-2">// Rvalue reference (C++11)</div>
              <div className="text-emerald-400">void foo(std::vector&lt;int&gt;&amp;&amp; vec);</div>
            </motion.div>
          )}
          
          {step === 3 && (
            <motion.div
              key="3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-mono text-sm space-y-1"
            >
              <div className="text-slate-400">// std::move casts to rvalue</div>
              <div className="text-white">std::vector&lt;int&gt; source = {'{'}1, 2, 3{'}'};</div>
              <div className="text-white">std::vector&lt;int&gt; dest = <span className="text-emerald-400">std::move(source)</span>;</div>
              <div className="text-xs text-slate-400 mt-2">// source is now in valid but unspecified state</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="flex gap-1 justify-center">
        {[0, 1, 2, 3].map(i => (
          <div
            key={i}
            onClick={() => setStep(i)}
            className={cn(
              "w-2 h-2 rounded-full cursor-pointer",
              i === step ? "bg-violet-500" : "bg-slate-300"
            )}
          />
        ))}
      </div>
    </div>
  )
}

// ============= LAMBDA VISUALIZER =============
export function LambdaVisualizer() {
  const [captureType, setCaptureType] = useState<'value' | 'ref' | 'all'>('value')
  
  const captures = {
    value: { syntax: '[=]', desc: 'Capture all by value', example: 'auto f = [=]() { return x + y; };' },
    ref: { syntax: '[&]', desc: 'Capture all by reference', example: 'auto f = [&]() { x++; };' },
    all: { syntax: '[x, &y]', desc: 'Mixed capture', example: 'auto f = [x, &y]() { y = x * 2; };' }
  }
  
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium">Lambda Expressions</h3>
      
      <div className="bg-slate-900 rounded-lg p-4 font-mono text-sm">
        <div className="flex items-center gap-1 mb-4">
          <span className="px-2 py-1 bg-violet-500/30 rounded">[captures]</span>
          <span className="text-slate-400">(params)</span>
          <span className="text-slate-400">mutable</span>
          <span className="text-slate-400">-&gt; ret</span>
          <span className="text-slate-400">{'{ body }'}</span>
        </div>
        
        <div className="flex gap-2 mb-3">
          {Object.entries(captures).map(([key, val]) => (
            <Button
              key={key}
              size="sm"
              variant={captureType === key ? 'default' : 'outline'}
              onClick={() => setCaptureType(key as any)}
            >
              {val.syntax}
            </Button>
          ))}
        </div>
        
        <motion.div
          key={captureType}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-2"
        >
          <div className="text-xs text-slate-400">{captures[captureType].desc}</div>
          <div className="text-emerald-400">{captures[captureType].example}</div>
        </motion.div>
      </div>
    </div>
  )
}

// ============= CONSTRUCTOR ORDER VISUALIZER =============
export function ConstructorOrderVisualizer() {
  const [step, setStep] = useState(0)
  
  useEffect(() => {
    const timer = setInterval(() => {
      setStep(s => (s + 1) % 5)
    }, 1500)
    return () => clearInterval(timer)
  }, [])
  
  const steps = [
    { phase: '1. Base class constructor', desc: 'Initialize base class members first', color: 'bg-blue-500' },
    { phase: '2. Member initializers', desc: 'Initialize member variables in declaration order', color: 'bg-emerald-500' },
    { phase: '3. Constructor body', desc: 'Execute constructor body code', color: 'bg-amber-500' },
    { phase: '4. Destructor (reverse)', desc: 'Destroy in reverse order on scope exit', color: 'bg-red-500' },
    { phase: '5. Base destructor', desc: 'Finally destroy base class', color: 'bg-violet-500' }
  ]
  
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium">Construction & Destruction Order</h3>
      
      <div className="bg-slate-900 rounded-lg p-4">
        <div className="space-y-2">
          {steps.map((s, idx) => (
            <motion.div
              key={idx}
              animate={{
                x: step === idx ? 10 : 0,
                opacity: step === idx ? 1 : 0.5
              }}
              className="flex items-center gap-3"
            >
              <div className={cn("w-3 h-3 rounded-full", s.color)} />
              <div className="flex-1">
                <div className="text-sm text-white">{s.phase}</div>
                <div className="text-xs text-slate-400">{s.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ============= ITERATOR VISUALIZER =============
export function IteratorVisualizer() {
  const [position, setPosition] = useState(0)
  const data = [10, 20, 30, 40, 50]
  
  useEffect(() => {
    const timer = setInterval(() => {
      setPosition(p => (p + 1) % (data.length + 1))
    }, 1000)
    return () => clearInterval(timer)
  }, [data.length])
  
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium">STL Iterator Traversal</h3>
      
      <div className="bg-slate-900 rounded-lg p-4">
        <div className="flex items-center gap-1 mb-4">
          {data.map((v, i) => (
            <div key={i} className="relative">
              <div className={cn(
                "w-12 h-12 flex items-center justify-center border-2 rounded font-mono text-sm transition-colors",
                i === position ? "border-violet-500 bg-violet-500/20" : "border-slate-600"
              )}>
                {v}
              </div>
              {i === position && (
                <motion.div
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="absolute -top-6 left-1/2 -translate-x-1/2 text-violet-400 text-xs"
                >
                  it
                </motion.div>
              )}
            </div>
          ))}
          {position === data.length && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="px-2 py-1 bg-red-500/20 border border-red-500 rounded text-xs text-red-400"
            >
              end()
            </motion.div>
          )}
        </div>
        
        <div className="font-mono text-sm space-y-1">
          <div className="text-slate-400">// Iterator types</div>
          <div className="text-white">std::vector&lt;int&gt;::iterator it;</div>
          <div className="text-emerald-400">for (auto it = v.begin(); it != v.end(); ++it)</div>
          <div className="text-white pl-4">std::cout &lt;&lt; *it;</div>
        </div>
      </div>
    </div>
  )
}

// ============= NAMESPACE VISUALIZER =============
export function NamespaceVisualizer() {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium">Namespaces</h3>
      
      <div className="bg-slate-900 rounded-lg p-4 font-mono text-sm">
        <div className="grid grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-3 bg-blue-500/10 border border-blue-500 rounded"
          >
            <div className="text-blue-400">namespace math {'{'}</div>
            <div className="pl-4 text-white">int add(int a, int b);</div>
            <div className="text-blue-400">{'}'}</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="p-3 bg-emerald-500/10 border border-emerald-500 rounded"
          >
            <div className="text-emerald-400">namespace utils {'{'}</div>
            <div className="pl-4 text-white">int add(int a, int b);</div>
            <div className="text-emerald-400">{'}'}</div>
          </motion.div>
        </div>
        
        <div className="mt-4 text-slate-400">// Usage</div>
        <div className="text-white">math::add(1, 2);  <span className="text-slate-400">// math version</span></div>
        <div className="text-white">utils::add(1, 2); <span className="text-slate-400">// utils version</span></div>
      </div>
    </div>
  )
}
