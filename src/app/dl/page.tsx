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
import { NeuralNetworkVisualizer } from '@/components/visualizations/NeuralNetworkVisualizer'
import { ActivationFunctionVisualizer } from '@/components/visualizations/MLVisualizers'
import { ArrowLeft, Moon, Sun, Network, Sparkles } from 'lucide-react'

export default function DLPage() {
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
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center">
                <Network className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold">Deep Learning</h1>
                <p className="text-xs text-muted-foreground">Neural Networks & Architectures</p>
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
              Neural Network Visualizations
            </Badge>
            <h2 className="text-3xl font-bold mb-2">Deep Learning</h2>
            <p className="text-muted-foreground max-w-2xl">
              Understand neural network architectures, activation functions, and modern deep learning techniques.
            </p>
          </motion.div>

          {/* Content Tabs */}
          <Tabs defaultValue="neural" className="space-y-6">
            <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0">
              <TabsTrigger value="neural" className="data-[state=active]:bg-pink-500 data-[state=active]:text-white">Neural Networks</TabsTrigger>
              <TabsTrigger value="activation" className="data-[state=active]:bg-pink-500 data-[state=active]:text-white">Activation Functions</TabsTrigger>
              <TabsTrigger value="cnn" className="data-[state=active]:bg-pink-500 data-[state=active]:text-white">CNNs</TabsTrigger>
              <TabsTrigger value="rnn" className="data-[state=active]:bg-pink-500 data-[state=active]:text-white">RNNs & LSTMs</TabsTrigger>
              <TabsTrigger value="architectures" className="data-[state=active]:bg-pink-500 data-[state=active]:text-white">Architectures</TabsTrigger>
            </TabsList>

            {/* Neural Networks Tab */}
            <TabsContent value="neural" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Neural Network Architecture</CardTitle>
                    <CardDescription>Watch forward/backward pass animate</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <NeuralNetworkVisualizer />
                  </CardContent>
                </Card>

                <ConceptCard
                  title="Neural Network Basics"
                  description="Foundation of deep learning"
                  definition="A neural network is a computational model inspired by the human brain, consisting of interconnected nodes (neurons) organized in layers that process information."
                  codeExample={{
                    code: `import torch
import torch.nn as nn

# Define a simple neural network
class SimpleNN(nn.Module):
    def __init__(self, input_size, hidden_size, output_size):
        super().__init__()
        self.layer1 = nn.Linear(input_size, hidden_size)
        self.relu = nn.ReLU()
        self.layer2 = nn.Linear(hidden_size, output_size)
    
    def forward(self, x):
        x = self.layer1(x)
        x = self.relu(x)
        x = self.layer2(x)
        return x

# Create model
model = SimpleNN(784, 128, 10)
print(f"Parameters: {sum(p.numel() for p in model.parameters())}")`,
                    language: 'python',
                    title: 'PyTorch Neural Network'
                  }}
                  keyPoints={[
                    { title: 'Input Layer', description: 'Receives raw data features' },
                    { title: 'Hidden Layers', description: 'Learn representations' },
                    { title: 'Output Layer', description: 'Produces predictions' },
                    { title: 'Weights & Biases', description: 'Learnable parameters' }
                  ]}
                />
              </div>
            </TabsContent>

            {/* Activation Functions Tab */}
            <TabsContent value="activation" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Activation Functions</CardTitle>
                    <CardDescription>Visualize different activation functions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ActivationFunctionVisualizer />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Why Activation Functions?</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Activation functions introduce non-linearity to neural networks, enabling them to learn complex patterns.
                    </p>
                    <div className="space-y-2">
                      <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded">
                        <span className="font-medium text-sm">ReLU</span>
                        <p className="text-xs text-muted-foreground">Fast, sparse activation, avoids vanishing gradients</p>
                      </div>
                      <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
                        <span className="font-medium text-sm">Sigmoid</span>
                        <p className="text-xs text-muted-foreground">Good for binary classification output (0-1)</p>
                      </div>
                      <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded">
                        <span className="font-medium text-sm">Tanh</span>
                        <p className="text-xs text-muted-foreground">Zero-centered, good for hidden layers</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* CNN Tab */}
            <TabsContent value="cnn" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <ConceptCard
                  title="Convolutional Neural Networks"
                  description="Image processing architecture"
                  definition="CNNs use convolutional layers to automatically learn spatial hierarchies of features from input images, making them ideal for computer vision tasks."
                  codeExample={{
                    code: `import torch.nn as nn

class CNN(nn.Module):
    def __init__(self, num_classes=10):
        super().__init__()
        self.features = nn.Sequential(
            # Convolutional layers
            nn.Conv2d(3, 32, kernel_size=3, padding=1),
            nn.ReLU(),
            nn.MaxPool2d(2, 2),
            
            nn.Conv2d(32, 64, kernel_size=3, padding=1),
            nn.ReLU(),
            nn.MaxPool2d(2, 2),
        )
        
        self.classifier = nn.Sequential(
            nn.Linear(64 * 8 * 8, 128),
            nn.ReLU(),
            nn.Linear(128, num_classes)
        )
    
    def forward(self, x):
        x = self.features(x)
        x = x.view(x.size(0), -1)
        return self.classifier(x)`,
                    language: 'python',
                    title: 'CNN Architecture'
                  }}
                  keyPoints={[
                    { title: 'Convolution', description: 'Extract features using filters' },
                    { title: 'Pooling', description: 'Reduce spatial dimensions' },
                    { title: 'Feature Maps', description: 'Learned representations' },
                    { title: 'Parameters', description: 'Shared weights reduce overfitting' }
                  ]}
                />

                <Card>
                  <CardHeader>
                    <CardTitle>CNN Layer Types</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <h4 className="font-medium">Convolution Layer</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Applies learnable filters to detect features like edges, textures, patterns
                      </p>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <h4 className="font-medium">Pooling Layer</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Max or average pooling to reduce dimensions and provide translation invariance
                      </p>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <h4 className="font-medium">Batch Normalization</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Normalizes activations to stabilize and accelerate training
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* RNN Tab */}
            <TabsContent value="rnn" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <ConceptCard
                  title="Recurrent Neural Networks"
                  description="Sequential data processing"
                  definition="RNNs process sequential data by maintaining a hidden state that captures information from previous time steps."
                  codeExample={{
                    code: `import torch.nn as nn

class RNN(nn.Module):
    def __init__(self, input_size, hidden_size, num_layers, num_classes):
        super().__init__()
        self.hidden_size = hidden_size
        self.num_layers = num_layers
        self.rnn = nn.RNN(input_size, hidden_size, num_layers, batch_first=True)
        self.fc = nn.Linear(hidden_size, num_classes)
    
    def forward(self, x):
        # Initialize hidden state
        h0 = torch.zeros(self.num_layers, x.size(0), self.hidden_size)
        
        # Forward propagate RNN
        out, _ = self.rnn(x, h0)
        
        # Decode hidden state of last time step
        out = self.fc(out[:, -1, :])
        return out`,
                    language: 'python',
                    title: 'RNN Implementation'
                  }}
                />

                <ConceptCard
                  title="LSTM Networks"
                  description="Long Short-Term Memory"
                  definition="LSTMs solve the vanishing gradient problem with gating mechanisms that control information flow, allowing them to learn long-term dependencies."
                  keyPoints={[
                    { title: 'Forget Gate', description: 'What to discard from cell state' },
                    { title: 'Input Gate', description: 'What new information to store' },
                    { title: 'Output Gate', description: 'What to output based on cell state' },
                    { title: 'Cell State', description: 'Long-term memory highway' }
                  ]}
                />
              </div>
            </TabsContent>

            {/* Architectures Tab */}
            <TabsContent value="architectures" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-4">
                {[
                  { name: 'ResNet', year: 2015, contribution: 'Skip connections for very deep networks' },
                  { name: 'VGG', year: 2014, contribution: 'Small 3x3 filters, deep architecture' },
                  { name: 'EfficientNet', year: 2019, contribution: 'Compound scaling for efficiency' },
                  { name: 'BERT', year: 2018, contribution: 'Bidirectional pre-training for NLP' },
                  { name: 'GPT', year: 2018, contribution: 'Autoregressive language model' },
                  { name: 'Vision Transformer', year: 2020, contribution: 'Transformers for images' }
                ].map((arch, idx) => (
                  <Card key={idx}>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg">{arch.name}</CardTitle>
                        <Badge variant="outline">{arch.year}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{arch.contribution}</p>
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
          <p className="text-sm text-muted-foreground">TechViz - Deep Learning</p>
        </div>
      </footer>
    </div>
  )
}
