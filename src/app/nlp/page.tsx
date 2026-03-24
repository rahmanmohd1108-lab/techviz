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
import { TransformerVisualizer } from '@/components/visualizations/AIVisualizers'
import { ArrowLeft, Moon, Sun, MessageSquare, Sparkles } from 'lucide-react'

export default function NLPPage() {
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
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold">Natural Language Processing</h1>
                <p className="text-xs text-muted-foreground">Text & Language Models</p>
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
              Language Understanding
            </Badge>
            <h2 className="text-3xl font-bold mb-2">Natural Language Processing</h2>
            <p className="text-muted-foreground max-w-2xl">
              Explore text processing, embeddings, transformers, and modern language models.
            </p>
          </motion.div>

          {/* Content Tabs */}
          <Tabs defaultValue="transformer" className="space-y-6">
            <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0">
              <TabsTrigger value="transformer" className="data-[state=active]:bg-indigo-500 data-[state=active]:text-white">Transformer</TabsTrigger>
              <TabsTrigger value="tokenization" className="data-[state=active]:bg-indigo-500 data-[state=active]:text-white">Tokenization</TabsTrigger>
              <TabsTrigger value="embeddings" className="data-[state=active]:bg-indigo-500 data-[state=active]:text-white">Embeddings</TabsTrigger>
              <TabsTrigger value="tasks" className="data-[state=active]:bg-indigo-500 data-[state=active]:text-white">NLP Tasks</TabsTrigger>
            </TabsList>

            {/* Transformer Tab */}
            <TabsContent value="transformer" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Transformer Architecture</CardTitle>
                  <CardDescription>Interactive component breakdown - watch auto-animation</CardDescription>
                </CardHeader>
                <CardContent>
                  <TransformerVisualizer />
                </CardContent>
              </Card>

              <div className="grid lg:grid-cols-2 gap-6">
                <ConceptCard
                  title="Self-Attention Mechanism"
                  description="The core of transformer models"
                  definition="Self-attention allows each token to attend to all other tokens in the sequence, computing weighted representations based on relevance."
                  codeExample={{
                    code: `# Simplified self-attention
import torch
import torch.nn.functional as F

def self_attention(Q, K, V):
    """
    Q: Query matrix
    K: Key matrix  
    V: Value matrix
    """
    d_k = Q.size(-1)
    
    # Compute attention scores
    scores = torch.matmul(Q, K.transpose(-2, -1)) / torch.sqrt(torch.tensor(d_k))
    
    # Apply softmax
    attention_weights = F.softmax(scores, dim=-1)
    
    # Apply attention to values
    output = torch.matmul(attention_weights, V)
    
    return output, attention_weights`,
                    language: 'python',
                    title: 'Self-Attention'
                  }}
                  keyPoints={[
                    { title: 'Query (Q)', description: 'What we are looking for' },
                    { title: 'Key (K)', description: 'What we match against' },
                    { title: 'Value (V)', description: 'The actual information' },
                    { title: 'Multi-Head', description: 'Parallel attention for different patterns' }
                  ]}
                />

                <Card>
                  <CardHeader>
                    <CardTitle>Positional Encoding</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Since transformers have no inherent sense of position, positional encodings are added to give the model information about token positions.
                    </p>
                    <div className="bg-muted p-3 rounded font-mono text-xs">
                      PE(pos, 2i) = sin(pos / 10000^(2i/d))<br/>
                      PE(pos, 2i+1) = cos(pos / 10000^(2i/d))
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Tokenization Tab */}
            <TabsContent value="tokenization" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <ConceptCard
                  title="Tokenization"
                  description="Converting text to tokens"
                  definition="Tokenization is the process of breaking down text into smaller units (tokens) that can be processed by language models."
                  codeExample={{
                    code: `from transformers import AutoTokenizer

# Load tokenizer
tokenizer = AutoTokenizer.from_pretrained('bert-base-uncased')

# Tokenize text
text = "Hello, how are you doing today?"
tokens = tokenizer.tokenize(text)
print(f"Tokens: {tokens}")

# Convert to IDs
token_ids = tokenizer.convert_tokens_to_ids(tokens)
print(f"IDs: {token_ids}")

# Encode (tokenize + convert to IDs)
input_ids = tokenizer.encode(text, add_special_tokens=True)
print(f"Input IDs: {input_ids}")`,
                    language: 'python',
                    title: 'BERT Tokenization'
                  }}
                />

                <Card>
                  <CardHeader>
                    <CardTitle>Tokenization Types</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <h4 className="font-medium">Word Tokenization</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        Split on spaces and punctuation. Simple but creates large vocabularies.
                      </p>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <h4 className="font-medium">Subword (BPE, WordPiece)</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        Break rare words into subword units. Used by modern models like BERT, GPT.
                      </p>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <h4 className="font-medium">Character Tokenization</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        Each character is a token. No OOV but very long sequences.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Embeddings Tab */}
            <TabsContent value="embeddings" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                {[
                  { name: 'Word2Vec', method: 'Skip-gram / CBOW', use: 'Static word embeddings' },
                  { name: 'GloVe', method: 'Co-occurrence matrix', use: 'Global vectors' },
                  { name: 'FastText', method: 'Subword embeddings', use: 'Handles OOV words' },
                  { name: 'BERT', method: 'Contextual embeddings', use: 'Dynamic based on context' },
                  { name: 'GPT', method: 'Autoregressive', use: 'Generation-focused' },
                  { name: 'Sentence-BERT', method: 'Siamese network', use: 'Sentence similarity' }
                ].map((emb, idx) => (
                  <Card key={idx}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{emb.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-xs text-muted-foreground">{emb.method}</p>
                      <Badge variant="outline" className="mt-2">{emb.use}</Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* NLP Tasks Tab */}
            <TabsContent value="tasks" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {[
                  { name: 'Sentiment Analysis', description: 'Classify text as positive, negative, or neutral', example: 'Product reviews, social media monitoring' },
                  { name: 'Named Entity Recognition', description: 'Identify entities like people, places, organizations', example: 'Information extraction, document analysis' },
                  { name: 'Question Answering', description: 'Extract answers from context passages', example: 'Search engines, chatbots' },
                  { name: 'Text Summarization', description: 'Generate concise summaries of long texts', example: 'News aggregation, document processing' },
                  { name: 'Machine Translation', description: 'Translate text between languages', example: 'Localization, communication' },
                  { name: 'Text Generation', description: 'Generate coherent text from prompts', example: 'Content creation, code completion' }
                ].map((task, idx) => (
                  <Card key={idx}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{task.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{task.description}</p>
                      <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-2">
                        Use case: {task.example}
                      </p>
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
          <p className="text-sm text-muted-foreground">TechViz - NLP</p>
        </div>
      </footer>
    </div>
  )
}
