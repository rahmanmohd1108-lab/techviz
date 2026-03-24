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
import { RAGPipelineVisualizer, LangChainVisualizer } from '@/components/visualizations/AIVisualizers'
import { ArrowLeft, Moon, Sun, Bot, Sparkles } from 'lucide-react'

export default function AIPage() {
  const [darkMode, setDarkMode] = useState(false)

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
            <Button variant="ghost" size="icon" asChild>
              <Link href="/">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold">AI & LangChain</h1>
                <p className="text-xs text-muted-foreground">LLMs, RAG & Applications</p>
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
              AI Application Development
            </Badge>
            <h2 className="text-3xl font-bold mb-2">AI & LangChain</h2>
            <p className="text-muted-foreground max-w-2xl">
              Learn to build AI applications with LLMs, RAG pipelines, and LangChain framework.
            </p>
          </motion.div>

          {/* Content Tabs */}
          <Tabs defaultValue="rag" className="space-y-6">
            <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0">
              <TabsTrigger value="rag" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white">RAG Pipeline</TabsTrigger>
              <TabsTrigger value="langchain" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white">LangChain</TabsTrigger>
              <TabsTrigger value="prompts" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white">Prompt Engineering</TabsTrigger>
              <TabsTrigger value="llm" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white">LLM Basics</TabsTrigger>
            </TabsList>

            {/* RAG Tab */}
            <TabsContent value="rag" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>RAG Pipeline</CardTitle>
                  <CardDescription>Retrieval-Augmented Generation - watch the pipeline animate</CardDescription>
                </CardHeader>
                <CardContent>
                  <RAGPipelineVisualizer />
                </CardContent>
              </Card>

              <div className="grid lg:grid-cols-2 gap-6">
                <ConceptCard
                  title="Retrieval-Augmented Generation"
                  description="Grounding LLMs with external knowledge"
                  definition="RAG combines the power of retrieval systems with generative AI. It retrieves relevant documents from a knowledge base and uses them as context for the LLM to generate more accurate, factual responses."
                  codeExample={{
                    code: `from langchain.vectorstores import Chroma
from langchain.embeddings import OpenAIEmbeddings
from langchain.chat_models import ChatOpenAI
from langchain.chains import RetrievalQA

# Create vector store
embeddings = OpenAIEmbeddings()
vectorstore = Chroma.from_documents(
    documents, embeddings
)

# Create RAG chain
llm = ChatOpenAI(model="gpt-4")
qa_chain = RetrievalQA.from_chain_type(
    llm=llm,
    chain_type="stuff",
    retriever=vectorstore.as_retriever()
)

# Query
response = qa_chain.run("What is the company policy?")`,
                    language: 'python',
                    title: 'RAG with LangChain'
                  }}
                  keyPoints={[
                    { title: 'Retrieval', description: 'Find relevant documents using similarity search' },
                    { title: 'Context', description: 'Pass documents as context to LLM' },
                    { title: 'Generation', description: 'LLM generates response using context' },
                    { title: 'Benefits', description: 'Reduced hallucinations, up-to-date info' }
                  ]}
                />

                <Card>
                  <CardHeader>
                    <CardTitle>RAG Components</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 bg-cyan-50 dark:bg-cyan-900/20 rounded-lg">
                      <h4 className="font-medium text-cyan-700 dark:text-cyan-300">Document Loaders</h4>
                      <p className="text-xs text-muted-foreground mt-1">PDF, Web, Database, CSV loaders</p>
                    </div>
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                      <h4 className="font-medium text-emerald-700 dark:text-emerald-300">Text Splitters</h4>
                      <p className="text-xs text-muted-foreground mt-1">Chunk documents for optimal retrieval</p>
                    </div>
                    <div className="p-3 bg-violet-50 dark:bg-violet-900/20 rounded-lg">
                      <h4 className="font-medium text-violet-700 dark:text-violet-300">Vector Stores</h4>
                      <p className="text-xs text-muted-foreground mt-1">Pinecone, Weaviate, Chroma, FAISS</p>
                    </div>
                    <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                      <h4 className="font-medium text-amber-700 dark:text-amber-300">Embeddings</h4>
                      <p className="text-xs text-muted-foreground mt-1">OpenAI, Cohere, HuggingFace</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* LangChain Tab */}
            <TabsContent value="langchain" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>LangChain Components</CardTitle>
                  <CardDescription>Click components to learn more - auto-animation on load</CardDescription>
                </CardHeader>
                <CardContent>
                  <LangChainVisualizer />
                </CardContent>
              </Card>

              <div className="grid lg:grid-cols-2 gap-6">
                <ConceptCard
                  title="Chains"
                  description="Sequence operations together"
                  definition="Chains allow you to combine multiple components into a single, coherent operation. They can be simple (LLMChain) or complex (SequentialChain)."
                  codeExample={{
                    code: `from langchain.chains import LLMChain, SequentialChain
from langchain.prompts import PromptTemplate

# Define prompts
synopsis_prompt = PromptTemplate(
    template="Write a synopsis for {title}",
    input_variables=["title"]
)

review_prompt = PromptTemplate(
    template="Review this synopsis: {synopsis}",
    input_variables=["synopsis"]
)

# Create chains
chain1 = LLMChain(llm=llm, prompt=synopsis_prompt, output_key="synopsis")
chain2 = LLMChain(llm=llm, prompt=review_prompt, output_key="review")

# Combine into sequential chain
overall_chain = SequentialChain(
    chains=[chain1, chain2],
    input_variables=["title"],
    output_variables=["synopsis", "review"]
)`,
                    language: 'python',
                    title: 'Chains Example'
                  }}
                />

                <ConceptCard
                  title="Agents"
                  description="Dynamic decision-making"
                  definition="Agents use LLMs to decide which actions to take. They can use tools, make decisions, and iterate until they reach a final answer."
                  codeExample={{
                    code: `from langchain.agents import initialize_agent, Tool
from langchain.tools import DuckDuckGoSearchRun

# Define tools
search = DuckDuckGoSearchRun()
tools = [
    Tool(
        name="Search",
        func=search.run,
        description="Useful for searching the internet"
    )
]

# Create agent
agent = initialize_agent(
    tools,
    llm,
    agent="zero-shot-react-description",
    verbose=True
)

# Run agent
agent.run("What's the weather in San Francisco?")`,
                    language: 'python',
                    title: 'Agent Example'
                  }}
                />
              </div>
            </TabsContent>

            {/* Prompt Engineering Tab */}
            <TabsContent value="prompts" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {[
                  { name: 'Zero-Shot', description: 'Ask directly without examples', example: 'Translate "hello" to French:' },
                  { name: 'Few-Shot', description: 'Provide examples before asking', example: 'Translate:\n"cat" → "chat"\n"dog" → "chien"\n"bird" → ?' },
                  { name: 'Chain-of-Thought', description: 'Encourage step-by-step reasoning', example: 'Think step by step: If I have 5 apples and eat 2...' },
                  { name: 'ReAct', description: 'Reasoning + Acting in loops', example: 'Thought: I need to search\nAction: search(query)\nObservation: ...' }
                ].map((technique, idx) => (
                  <Card key={idx}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{technique.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">{technique.description}</p>
                      <div className="bg-muted p-2 rounded text-xs font-mono">
                        {technique.example}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* LLM Tab */}
            <TabsContent value="llm" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                {[
                  { name: 'OpenAI GPT-4', description: 'Most capable, best reasoning', use: 'Complex tasks, analysis' },
                  { name: 'Claude', description: 'Long context, safety-focused', use: 'Document analysis, coding' },
                  { name: 'Gemini', description: 'Multimodal, Google integration', use: 'Vision tasks, research' },
                  { name: 'Llama', description: 'Open weights, customizable', use: 'On-premise deployment' },
                  { name: 'Mistral', description: 'Efficient, open source', use: 'Cost-effective apps' },
                  { name: 'Cohere', description: 'Enterprise-focused, embeddings', use: 'Enterprise search' }
                ].map((model, idx) => (
                  <Card key={idx}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{model.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{model.description}</p>
                      <Badge variant="outline" className="mt-2">{model.use}</Badge>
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
          <p className="text-sm text-muted-foreground">TechViz - AI & LangChain</p>
        </div>
      </footer>
    </div>
  )
}
