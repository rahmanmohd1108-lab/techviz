'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CodeBlock } from '@/components/CodeBlock'
import { ChevronDown, ChevronUp, Lightbulb, Code, BookOpen, Zap } from 'lucide-react'

interface KeyPoint {
  title: string
  description: string
}

interface ConceptCardProps {
  title: string
  description: string
  definition?: string
  visualExplanation?: React.ReactNode
  codeExample?: {
    code: string
    language?: string
    title?: string
  }
  realWorldExample?: string
  keyPoints?: KeyPoint[]
  analogy?: string
  complexity?: {
    time: string
    space: string
  }
  className?: string
  badge?: string
  badgeColor?: string
}

export function ConceptCard({
  title,
  description,
  definition,
  visualExplanation,
  codeExample,
  realWorldExample,
  keyPoints,
  analogy,
  complexity,
  className,
  badge,
  badgeColor = 'bg-violet-500'
}: ConceptCardProps) {
  const [expanded, setExpanded] = useState(true)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className={cn("overflow-hidden", className)}>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <CardTitle className="text-xl">{title}</CardTitle>
                {badge && (
                  <Badge className={cn("text-white", badgeColor)}>
                    {badge}
                  </Badge>
                )}
              </div>
              <CardDescription>{description}</CardDescription>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setExpanded(!expanded)}
              className="ml-2"
            >
              {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>
        
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CardContent className="space-y-4">
                {/* Definition Section */}
                {definition && (
                  <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30 rounded-lg border border-violet-100 dark:border-violet-900">
                    <BookOpen className="h-5 w-5 text-violet-500 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-sm text-violet-700 dark:text-violet-300 mb-1">Definition</h4>
                      <p className="text-sm text-muted-foreground">{definition}</p>
                    </div>
                  </div>
                )}

                {/* Visual Explanation */}
                {visualExplanation && (
                  <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-950/30 dark:to-blue-950/30 rounded-lg border border-cyan-100 dark:border-cyan-900">
                    <Zap className="h-5 w-5 text-cyan-500 mt-0.5 shrink-0" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm text-cyan-700 dark:text-cyan-300 mb-2">Visual Explanation</h4>
                      {visualExplanation}
                    </div>
                  </div>
                )}

                {/* Code Example */}
                {codeExample && (
                  <div className="flex items-start gap-3">
                    <Code className="h-5 w-5 text-emerald-500 mt-0.5 shrink-0" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm text-emerald-700 dark:text-emerald-300 mb-2">Code Example</h4>
                      <CodeBlock
                        code={codeExample.code}
                        language={codeExample.language || 'typescript'}
                        title={codeExample.title}
                      />
                    </div>
                  </div>
                )}

                {/* Real World Example */}
                {realWorldExample && (
                  <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 rounded-lg border border-amber-100 dark:border-amber-900">
                    <Lightbulb className="h-5 w-5 text-amber-500 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-sm text-amber-700 dark:text-amber-300 mb-1">Real-World Example</h4>
                      <p className="text-sm text-muted-foreground">{realWorldExample}</p>
                    </div>
                  </div>
                )}

                {/* Analogy */}
                {analogy && (
                  <div className="p-4 bg-gradient-to-r from-pink-50 to-rose-50 dark:from-pink-950/30 dark:to-rose-950/30 rounded-lg border border-pink-100 dark:border-pink-900">
                    <p className="text-sm italic text-muted-foreground">
                      <span className="font-semibold text-pink-600 dark:text-pink-400">💡 Analogy: </span>
                      {analogy}
                    </p>
                  </div>
                )}

                {/* Complexity */}
                {complexity && (
                  <div className="flex gap-4">
                    <Badge variant="outline" className="px-3 py-1">
                      Time: <span className="ml-1 font-mono text-emerald-600">{complexity.time}</span>
                    </Badge>
                    <Badge variant="outline" className="px-3 py-1">
                      Space: <span className="ml-1 font-mono text-blue-600">{complexity.space}</span>
                    </Badge>
                  </div>
                )}

                {/* Key Points */}
                {keyPoints && keyPoints.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Key Points</h4>
                    <ul className="space-y-2">
                      {keyPoints.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                          <div>
                            <span className="font-medium">{point.title}:</span>{' '}
                            <span className="text-muted-foreground">{point.description}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  )
}
