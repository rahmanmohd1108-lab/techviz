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
import { LinearRegressionVisualizer, KMeansVisualizer, ActivationFunctionVisualizer } from '@/components/visualizations/MLVisualizers'
import { ArrowLeft, Moon, Sun, Brain, Sparkles } from 'lucide-react'

export default function MLPage() {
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
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold">Machine Learning</h1>
                <p className="text-xs text-muted-foreground">Algorithms & Model Building</p>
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
              Interactive Visualizations
            </Badge>
            <h2 className="text-3xl font-bold mb-2">Machine Learning</h2>
            <p className="text-muted-foreground max-w-2xl">
              Explore supervised and unsupervised learning algorithms with interactive visualizations.
            </p>
          </motion.div>

          {/* Content Tabs */}
          <Tabs defaultValue="regression" className="space-y-6">
            <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0">
              <TabsTrigger value="regression" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white">Regression</TabsTrigger>
              <TabsTrigger value="classification" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white">Classification</TabsTrigger>
              <TabsTrigger value="clustering" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white">Clustering</TabsTrigger>
              <TabsTrigger value="evaluation" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white">Evaluation</TabsTrigger>
            </TabsList>

            {/* Regression Tab */}
            <TabsContent value="regression" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Linear Regression</CardTitle>
                    <CardDescription>Watch the line fit to data points</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <LinearRegressionVisualizer />
                  </CardContent>
                </Card>

                <ConceptCard
                  title="Linear Regression"
                  description="Predicting continuous values"
                  definition="Linear regression finds the best-fit line through data points by minimizing the sum of squared distances between predicted and actual values."
                  codeExample={{
                    code: `import numpy as np
from sklearn.linear_model import LinearRegression

# Sample data
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([2, 4, 5, 4, 5])

# Create and fit model
model = LinearRegression()
model.fit(X, y)

# Predict
predictions = model.predict([[6], [7]])
print(f"Slope: {model.coef_[0]:.2f}")
print(f"Intercept: {model.intercept_:.2f}")
print(f"Predictions: {predictions}")`,
                    language: 'python',
                    title: 'Linear Regression'
                  }}
                  keyPoints={[
                    { title: 'Simple', description: 'One independent variable' },
                    { title: 'Multiple', description: 'Multiple independent variables' },
                    { title: 'Cost Function', description: 'Mean Squared Error (MSE)' },
                    { title: 'Assumptions', description: 'Linearity, independence, normality' }
                  ]}
                  realWorldExample="Predicting house prices based on square footage, number of rooms, and location."
                />
              </div>
            </TabsContent>

            {/* Classification Tab */}
            <TabsContent value="classification" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <ConceptCard
                  title="Decision Trees"
                  description="Tree-based classification"
                  definition="Decision trees split data based on feature values to create a tree-like model of decisions, leading to class predictions at leaf nodes."
                  codeExample={{
                    code: `from sklearn.tree import DecisionTreeClassifier
from sklearn.datasets import load_iris

# Load data
iris = load_iris()
X, y = iris.data, iris.target

# Create and train model
clf = DecisionTreeClassifier(max_depth=3)
clf.fit(X, y)

# Make predictions
predictions = clf.predict([[5.1, 3.5, 1.4, 0.2]])
print(f"Predicted class: {iris.target_names[predictions[0]]}")

# Feature importance
for name, importance in zip(iris.feature_names, clf.feature_importances_):
    print(f"{name}: {importance:.3f}")`,
                    language: 'python',
                    title: 'Decision Tree'
                  }}
                  keyPoints={[
                    { title: 'Splitting', description: 'Choose best feature to split on' },
                    { title: 'Criterion', description: 'Gini impurity or entropy' },
                    { title: 'Pruning', description: 'Remove branches to prevent overfitting' },
                    { title: 'Advantages', description: 'Interpretable, handles non-linear data' }
                  ]}
                />

                <ConceptCard
                  title="Support Vector Machines"
                  description="Maximum margin classifier"
                  definition="SVM finds the optimal hyperplane that maximizes the margin between different classes in the feature space."
                  codeExample={{
                    code: `from sklearn.svm import SVC
from sklearn.datasets import make_classification

# Generate data
X, y = make_classification(n_samples=100, n_features=2,
                           n_redundant=0, n_clusters_per_class=1)

# Create and train model
svm = SVC(kernel='rbf', C=1.0)
svm.fit(X, y)

# Predictions
predictions = svm.predict([[0.5, 0.5]])
print(f"Support vectors: {len(svm.support_vectors_)}")`,
                    language: 'python',
                    title: 'SVM'
                  }}
                  keyPoints={[
                    { title: 'Kernel Trick', description: 'Transform data to higher dimensions' },
                    { title: 'C Parameter', description: 'Controls regularization' },
                    { title: 'Gamma', description: 'Controls influence of single example' }
                  ]}
                />
              </div>
            </TabsContent>

            {/* Clustering Tab */}
            <TabsContent value="clustering" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>K-Means Clustering</CardTitle>
                    <CardDescription>Watch centroids move to cluster centers</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <KMeansVisualizer />
                  </CardContent>
                </Card>

                <ConceptCard
                  title="K-Means Clustering"
                  description="Unsupervised grouping algorithm"
                  definition="K-Means partitions data into K clusters by iteratively assigning points to the nearest centroid and updating centroid positions."
                  codeExample={{
                    code: `from sklearn.cluster import KMeans
import numpy as np

# Sample data
X = np.array([[1, 2], [1, 4], [1, 0],
              [10, 2], [10, 4], [10, 0]])

# Create and fit model
kmeans = KMeans(n_clusters=2, random_state=42)
kmeans.fit(X)

# Get cluster assignments
labels = kmeans.labels_
centroids = kmeans.cluster_centers_

print(f"Labels: {labels}")
print(f"Centroids:\\n{centroids}")`,
                    language: 'python',
                    title: 'K-Means'
                  }}
                  keyPoints={[
                    { title: 'Initialization', description: 'Random or K-means++' },
                    { title: 'K Selection', description: 'Elbow method or silhouette score' },
                    { title: 'Iterations', description: 'Until centroids stabilize' }
                  ]}
                />
              </div>
            </TabsContent>

            {/* Evaluation Tab */}
            <TabsContent value="evaluation" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {[
                  { name: 'Accuracy', formula: '(TP + TN) / Total', description: 'Overall correctness of predictions' },
                  { name: 'Precision', formula: 'TP / (TP + FP)', description: 'True positives out of all positive predictions' },
                  { name: 'Recall', formula: 'TP / (TP + FN)', description: 'True positives out of all actual positives' },
                  { name: 'F1 Score', formula: '2 × (P × R) / (P + R)', description: 'Harmonic mean of precision and recall' }
                ].map((metric, idx) => (
                  <Card key={idx}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{metric.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <code className="text-sm bg-muted px-2 py-1 rounded">{metric.formula}</code>
                      <p className="text-sm text-muted-foreground mt-2">{metric.description}</p>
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
          <p className="text-sm text-muted-foreground">TechViz - Machine Learning</p>
        </div>
      </footer>
    </div>
  )
}
