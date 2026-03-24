'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ConceptCard } from '@/components/shared/ConceptCard'
import { CodeBlock } from '@/components/CodeBlock'
import { WorkflowVisualizer } from '@/components/visualizations/AIVisualizers'
import { ArrowLeft, Moon, Sun, Workflow, Sparkles, Zap, Timer, Mouse, Mail, FileText, Database } from 'lucide-react'

export default function N8NPage() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const triggers = [
    { name: 'Webhook', icon: Zap, description: 'HTTP requests trigger the workflow', example: 'API endpoints, webhooks from services' },
    { name: 'Schedule', icon: Timer, description: 'Time-based triggers (cron)', example: 'Daily reports, periodic syncs' },
    { name: 'Manual', icon: Mouse, description: 'Manual execution from UI', example: 'Testing, one-time tasks' },
    { name: 'Email', icon: Mail, description: 'Incoming email triggers', example: 'Process support tickets' },
    { name: 'File', icon: FileText, description: 'File system changes', example: 'Process uploaded files' },
    { name: 'Database', icon: Database, description: 'Database events', example: 'React to new records' }
  ]

  const nodes = [
    { name: 'HTTP Request', description: 'Call external APIs and web services', category: 'Action' },
    { name: 'Database', description: 'Query and manipulate databases', category: 'Action' },
    { name: 'Code', description: 'Run JavaScript or Python', category: 'Logic' },
    { name: 'Function', description: 'Transform data with expressions', category: 'Logic' },
    { name: 'Condition', description: 'Branch based on conditions', category: 'Logic' },
    { name: 'Loop', description: 'Iterate over items', category: 'Logic' },
    { name: 'Merge', description: 'Combine data from branches', category: 'Logic' },
    { name: 'Split', description: 'Split data into batches', category: 'Logic' }
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center">
                <Workflow className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold">N8N & Automation</h1>
                <p className="text-xs text-muted-foreground">Workflow Automation</p>
              </div>
            </div>
          </div>

          <Button variant="ghost" size="icon" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Badge className="mb-4" variant="secondary">
              <Sparkles className="w-4 h-4 mr-2" />
              Visual Workflow Builder
            </Badge>
            <h2 className="text-3xl font-bold mb-2">N8N & Workflow Automation</h2>
            <p className="text-muted-foreground max-w-2xl">
              Learn to build automated workflows with triggers, actions, and integrations.
            </p>
          </motion.div>

          {/* Content Tabs */}
          <Tabs defaultValue="workflow" className="space-y-6">
            <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0">
              <TabsTrigger value="workflow" className="data-[state=active]:bg-rose-500 data-[state=active]:text-white">Workflow Builder</TabsTrigger>
              <TabsTrigger value="triggers" className="data-[state=active]:bg-rose-500 data-[state=active]:text-white">Triggers</TabsTrigger>
              <TabsTrigger value="nodes" className="data-[state=active]:bg-rose-500 data-[state=active]:text-white">Nodes & Actions</TabsTrigger>
              <TabsTrigger value="patterns" className="data-[state=active]:bg-rose-500 data-[state=active]:text-white">Patterns</TabsTrigger>
            </TabsList>

            {/* Workflow Tab */}
            <TabsContent value="workflow" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Workflow Example</CardTitle>
                  <CardDescription>Watch the workflow execute step by step</CardDescription>
                </CardHeader>
                <CardContent>
                  <WorkflowVisualizer />
                </CardContent>
              </Card>

              <div className="grid lg:grid-cols-2 gap-6">
                <ConceptCard
                  title="N8N Overview"
                  description="Open-source workflow automation"
                  definition="N8N is a workflow automation tool that allows you to connect different services and APIs visually. It uses a node-based approach where each node performs a specific action."
                  keyPoints={[
                    { title: 'Visual Builder', description: 'Drag-and-drop interface for workflows' },
                    { title: 'Self-Hosted', description: 'Run on your own infrastructure' },
                    { title: 'Extensible', description: 'Create custom nodes' },
                    { title: 'Integrations', description: '200+ pre-built integrations' }
                  ]}
                  codeExample={{
                    code: `// Example N8N workflow JSON structure
{
  "nodes": [
    {
      "name": "Webhook",
      "type": "n8n-nodes-base.webhook",
      "position": [250, 300],
      "parameters": {
        "httpMethod": "POST",
        "path": "my-webhook"
      }
    },
    {
      "name": "HTTP Request",
      "type": "n8n-nodes-base.httpRequest",
      "position": [450, 300],
      "parameters": {
        "url": "https://api.example.com/data",
        "method": "GET"
      }
    },
    {
      "name": "Set",
      "type": "n8n-nodes-base.set",
      "position": [650, 300],
      "parameters": {
        "values": {
          "string": [
            { "name": "status", "value": "processed" }
          ]
        }
      }
    }
  ],
  "connections": {
    "Webhook": { "main": [[{ "node": "HTTP Request", "type": "main", "index": 0 }]] },
    "HTTP Request": { "main": [[{ "node": "Set", "type": "main", "index": 0 }]] }
  }
}`,
                    language: 'json',
                    title: 'Workflow Structure'
                  }}
                />

                <Card>
                  <CardHeader>
                    <CardTitle>Workflow Concepts</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 bg-rose-50 dark:bg-rose-900/20 rounded-lg">
                      <h4 className="font-medium text-rose-700 dark:text-rose-300">Trigger Nodes</h4>
                      <p className="text-xs text-muted-foreground mt-1">Start the workflow when events occur</p>
                    </div>
                    <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                      <h4 className="font-medium text-amber-700 dark:text-amber-300">Action Nodes</h4>
                      <p className="text-xs text-muted-foreground mt-1">Perform operations like API calls, database queries</p>
                    </div>
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                      <h4 className="font-medium text-emerald-700 dark:text-emerald-300">Logic Nodes</h4>
                      <p className="text-xs text-muted-foreground mt-1">Control flow with conditions, loops, merges</p>
                    </div>
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <h4 className="font-medium text-blue-700 dark:text-blue-300">Data Flow</h4>
                      <p className="text-xs text-muted-foreground mt-1">Data passes between nodes as JSON objects</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Triggers Tab */}
            <TabsContent value="triggers" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-4">
                {triggers.map((trigger, idx) => (
                  <Card key={idx} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center">
                          <trigger.icon className="w-4 h-4 text-rose-500" />
                        </div>
                        <CardTitle className="text-lg">{trigger.name}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{trigger.description}</p>
                      <p className="text-xs text-rose-600 dark:text-rose-400 mt-2">
                        Use: {trigger.example}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Nodes Tab */}
            <TabsContent value="nodes" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-4">
                {nodes.map((node, idx) => (
                  <Card key={idx}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{node.name}</CardTitle>
                        <Badge variant={node.category === 'Action' ? 'default' : 'secondary'}>
                          {node.category}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{node.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Patterns Tab */}
            <TabsContent value="patterns" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {[
                  { 
                    name: 'ETL Pipeline', 
                    description: 'Extract, Transform, Load data between systems',
                    steps: ['Extract from source', 'Transform data', 'Load to destination'],
                    use: 'Data migration, analytics'
                  },
                  { 
                    name: 'Alert System', 
                    description: 'Monitor and send notifications',
                    steps: ['Check condition', 'Evaluate threshold', 'Send alert'],
                    use: 'System monitoring, incident response'
                  },
                  { 
                    name: 'Data Sync', 
                    description: 'Keep systems synchronized',
                    steps: ['Get changes', 'Compare', 'Apply updates'],
                    use: 'CRM sync, inventory management'
                  },
                  { 
                    name: 'Form Processing', 
                    description: 'Handle form submissions',
                    steps: ['Receive submission', 'Validate data', 'Store & notify'],
                    use: 'Lead capture, support tickets'
                  }
                ].map((pattern, idx) => (
                  <Card key={idx}>
                    <CardHeader>
                      <CardTitle className="text-lg">{pattern.name}</CardTitle>
                      <CardDescription>{pattern.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-1 text-xs mb-3">
                        {pattern.steps.map((step, i) => (
                          <span key={i} className="flex items-center">
                            <span className="bg-muted px-2 py-1 rounded">{step}</span>
                            {i < pattern.steps.length - 1 && <span className="mx-1">→</span>}
                          </span>
                        ))}
                      </div>
                      <Badge variant="outline">{pattern.use}</Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 px-4 border-t border-border">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Button variant="ghost" asChild>
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </Button>
          <p className="text-sm text-muted-foreground">TechViz - N8N & Automation</p>
        </div>
      </footer>
    </div>
  )
}
