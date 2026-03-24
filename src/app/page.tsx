'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Database,
  Brain,
  Network,
  MessageSquare,
  Bot,
  Workflow,
  Code2,
  Menu,
  X,
  Moon,
  Sun,
  Sparkles,
  GitBranch,
  ChevronRight,
  ArrowRight,
  Zap,
  BookOpen,
  Cpu,
  Layers
} from 'lucide-react'

const topics = [
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    description: 'Master sorting, trees, graphs, linked lists, stacks, queues, and hash tables with interactive visualizations',
    icon: GitBranch,
    color: 'from-violet-500 to-purple-600',
    href: '/dsa',
    stats: { concepts: 15, visualizations: 8 }
  },
  {
    id: 'cpp',
    title: 'C++ Programming',
    description: 'Complete C++ guide: pointers, OOP, templates, STL, memory management, and modern C++ features',
    icon: Code2,
    color: 'from-blue-500 to-cyan-600',
    href: '/cpp',
    stats: { concepts: 25, visualizations: 12 }
  },
  {
    id: 'sql',
    title: 'SQL & Databases',
    description: 'Learn SQL joins, queries, indexing, normalization, and database design principles',
    icon: Database,
    color: 'from-emerald-500 to-teal-600',
    href: '/sql',
    stats: { concepts: 12, visualizations: 5 }
  },
  {
    id: 'programming',
    title: 'Programming Concepts',
    description: 'Understand OOP principles, design patterns, functional programming, and SOLID principles',
    icon: Code2,
    color: 'from-amber-500 to-orange-600',
    href: '/programming',
    stats: { concepts: 18, visualizations: 6 }
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    description: 'Explore linear regression, clustering, decision trees, SVMs, and model evaluation techniques',
    icon: Brain,
    color: 'from-pink-500 to-rose-600',
    href: '/ml',
    stats: { concepts: 14, visualizations: 7 }
  },
  {
    id: 'dl',
    title: 'Deep Learning',
    description: 'Dive into neural networks, activation functions, CNNs, RNNs, and modern architectures',
    icon: Network,
    color: 'from-indigo-500 to-blue-600',
    href: '/dl',
    stats: { concepts: 16, visualizations: 8 }
  },
  {
    id: 'nlp',
    title: 'NLP',
    description: 'Text processing, embeddings, transformers, tokenization, and language models',
    icon: MessageSquare,
    color: 'from-cyan-500 to-teal-600',
    href: '/nlp',
    stats: { concepts: 12, visualizations: 5 }
  },
  {
    id: 'ai',
    title: 'AI & LangChain',
    description: 'Build AI applications with RAG, LLMs, LangChain components, and prompt engineering',
    icon: Bot,
    color: 'from-rose-500 to-pink-600',
    href: '/ai',
    stats: { concepts: 14, visualizations: 6 }
  },
  {
    id: 'n8n',
    title: 'N8N & Automation',
    description: 'Automate workflows with triggers, nodes, actions, and integration patterns',
    icon: Workflow,
    color: 'from-slate-500 to-gray-600',
    href: '/n8n',
    stats: { concepts: 10, visualizations: 4 }
  }
]

export default function HomePage() {
  const [darkMode, setDarkMode] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                TechViz
              </h1>
              <p className="text-xs text-muted-foreground hidden sm:block">Learn by Visualizing</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-violet-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-violet-500/10 to-purple-500/10 rounded-full blur-3xl" />
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-32 left-20 w-16 h-16 bg-gradient-to-br from-violet-500 to-purple-500 rounded-xl opacity-20 hidden md:block"
        />
        <motion.div
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 right-20 w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl opacity-20 hidden md:block"
        />
        <motion.div
          animate={{ y: [-5, 15, -5] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-48 right-40 w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl opacity-20 hidden md:block"
        />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-4 px-4 py-1 text-sm" variant="secondary">
              <Sparkles className="w-4 h-4 mr-2" />
              Interactive Learning Platform
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              TechViz
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
          >
            Master technical concepts through interactive visualizations.
            <br className="hidden md:block" />
            From Data Structures to AI - see how things actually work.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Button size="lg" className="gap-2" asChild>
              <Link href="/dsa">
                Start Learning
                <ChevronRight className="w-4 h-4" />
              </Link>
            </Button>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 flex flex-wrap justify-center gap-8"
          >
            {[
              { label: 'Topics', value: '9' },
              { label: 'Visualizations', value: '60+' },
              { label: 'Code Examples', value: '150+' }
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Topics Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Choose Your Path</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Select a topic to explore with interactive visualizations, code examples, and real-world applications.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topics.map((topic, idx) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * idx }}
              >
                <Link href={topic.href}>
                  <Card className="h-full hover:shadow-lg transition-all duration-300 hover:scale-[1.02] cursor-pointer group">
                    <CardHeader className="pb-3">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center mb-3 bg-gradient-to-br",
                        topic.color
                      )}>
                        <topic.icon className="w-6 h-6 text-white" />
                      </div>
                      <CardTitle className="text-lg group-hover:text-violet-600 transition-colors">
                        {topic.title}
                      </CardTitle>
                      <CardDescription className="line-clamp-2">
                        {topic.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <BookOpen className="w-3 h-3" />
                            {topic.stats.concepts} concepts
                          </span>
                          <span className="flex items-center gap-1">
                            <Zap className="w-3 h-3" />
                            {topic.stats.visualizations} viz
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-violet-600 group-hover:translate-x-1 transition-all" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground">Each topic features comprehensive learning materials</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Layers,
                title: 'Visual Explanations',
                description: 'Interactive 2D/3D visualizations that animate automatically when you open a page',
                color: 'text-violet-500'
              },
              {
                icon: Code2,
                title: 'Code Examples',
                description: 'Syntax-highlighted code snippets with copy functionality for hands-on learning',
                color: 'text-emerald-500'
              },
              {
                icon: Cpu,
                title: 'Real-World Applications',
                description: 'Practical examples and use cases to understand how concepts apply in practice',
                color: 'text-amber-500'
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx }}
                className="text-center"
              >
                <div className={cn(
                  "w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4",
                  feature.color
                )}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>TechViz - Interactive Technology Learning Platform</p>
        </div>
      </footer>
    </div>
  )
}
