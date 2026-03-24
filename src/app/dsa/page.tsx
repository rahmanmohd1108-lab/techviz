'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CodeBlock } from '@/components/CodeBlock'
import {
  SortingVisualizer,
  SearchingVisualizer,
  ArrayOpsVisualizer,
  ComplexityVisualizer,
  TwoPointerVisualizer,
  SlidingWindowVisualizer
} from '@/components/visualizations/DSAVisualizers'
import {
  BSTOperationsVisualizer,
  HeapVisualizer,
  DijkstraVisualizer,
  TopoSortVisualizer
} from '@/components/visualizations/TreeGraphVisualizers'
import { TreeVisualizer } from '@/components/visualizations/TreeVisualizer'
import { GraphVisualizer } from '@/components/visualizations/GraphVisualizer'
import { LinkedListVisualizer } from '@/components/visualizations/LinkedListVisualizer'
import { StackVisualizer, QueueVisualizer } from '@/components/visualizations/StackQueueVisualizer'
import { HashTableVisualizer } from '@/components/visualizations/HashTableVisualizer'
import {
  ArrowLeft,
  Moon,
  Sun,
  Sparkles,
  GitBranch
} from 'lucide-react'

export default function DSAPage() {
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
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                <GitBranch className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold">Data Structures & Algorithms</h1>
                <p className="text-xs text-muted-foreground">Interactive Visualizations</p>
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
              Visual Learning Platform
            </Badge>
            <h2 className="text-3xl font-bold mb-2">Data Structures & Algorithms</h2>
            <p className="text-muted-foreground max-w-2xl">
              Explore every concept with animated visualizations that run automatically. 
              Click tabs to explore different topics.
            </p>
          </motion.div>

          {/* Content Tabs */}
          <Tabs defaultValue="sorting" className="space-y-6">
            <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0">
              <TabsTrigger value="sorting" className="data-[state=active]:bg-violet-500 data-[state=active]:text-white">Sorting</TabsTrigger>
              <TabsTrigger value="searching" className="data-[state=active]:bg-violet-500 data-[state=active]:text-white">Searching</TabsTrigger>
              <TabsTrigger value="arrays" className="data-[state=active]:bg-violet-500 data-[state=active]:text-white">Arrays</TabsTrigger>
              <TabsTrigger value="trees" className="data-[state=active]:bg-violet-500 data-[state=active]:text-white">Trees</TabsTrigger>
              <TabsTrigger value="heaps" className="data-[state=active]:bg-violet-500 data-[state=active]:text-white">Heaps</TabsTrigger>
              <TabsTrigger value="graphs" className="data-[state=active]:bg-violet-500 data-[state=active]:text-white">Graphs</TabsTrigger>
              <TabsTrigger value="linkedlist" className="data-[state=active]:bg-violet-500 data-[state=active]:text-white">Linked List</TabsTrigger>
              <TabsTrigger value="stack-queue" className="data-[state=active]:bg-violet-500 data-[state=active]:text-white">Stack & Queue</TabsTrigger>
              <TabsTrigger value="hashtable" className="data-[state=active]:bg-violet-500 data-[state=active]:text-white">Hash Table</TabsTrigger>
              <TabsTrigger value="complexity" className="data-[state=active]:bg-violet-500 data-[state=active]:text-white">Complexity</TabsTrigger>
            </TabsList>

            {/* ============= SORTING TAB ============= */}
            <TabsContent value="sorting" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Bubble Sort</CardTitle>
                    <CardDescription>Compare adjacent elements and swap</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <SortingVisualizer algorithm="bubble" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Selection Sort</CardTitle>
                    <CardDescription>Find minimum and place at beginning</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <SortingVisualizer algorithm="selection" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Insertion Sort</CardTitle>
                    <CardDescription>Insert each element in correct position</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <SortingVisualizer algorithm="insertion" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Sorting Algorithms Comparison</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {[
                        { name: 'Bubble Sort', best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
                        { name: 'Selection Sort', best: 'O(n²)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
                        { name: 'Insertion Sort', best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
                        { name: 'Merge Sort', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)' },
                        { name: 'Quick Sort', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)' }
                      ].map((algo) => (
                        <div key={algo.name} className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded text-xs">
                          <span className="font-medium">{algo.name}</span>
                          <div className="flex gap-3 text-muted-foreground">
                            <span>Avg: {algo.avg}</span>
                            <span>Space: {algo.space}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <Card>
                <CardHeader>
                  <CardTitle>Bubble Sort Implementation</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`function bubbleSort(arr: number[]): number[] {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap elements
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    // Optimization: stop if no swaps
    if (!swapped) break;
  }
  return arr;
}

// Example
const arr = [64, 34, 25, 12, 22, 11, 90];
console.log(bubbleSort(arr)); // [11, 12, 22, 25, 34, 64, 90]`}
                    language="typescript"
                    title="Bubble Sort"
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= SEARCHING TAB ============= */}
            <TabsContent value="searching" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Binary Search</CardTitle>
                    <CardDescription>Divide and conquer on sorted arrays</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <SearchingVisualizer algorithm="binary" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Linear Search</CardTitle>
                    <CardDescription>Sequential search through elements</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <SearchingVisualizer algorithm="linear" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Two Pointer Technique</CardTitle>
                    <CardDescription>Find pair with target sum</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <TwoPointerVisualizer />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Sliding Window</CardTitle>
                    <CardDescription>Find max sum subarray of size k</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <SlidingWindowVisualizer />
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Binary Search Implementation</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`function binarySearch(arr: number[], target: number): number {
  let left = 0;
  let right = arr.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  
  return -1; // Not found
}

// Example
const sorted = [2, 5, 8, 12, 16, 23, 38, 45, 56, 67, 78, 89];
console.log(binarySearch(sorted, 23)); // Output: 5`}
                    language="typescript"
                    title="Binary Search"
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= ARRAYS TAB ============= */}
            <TabsContent value="arrays" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Array Operations</CardTitle>
                    <CardDescription>Insert, delete, access operations</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ArrayOpsVisualizer />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Array Properties</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <h4 className="font-medium text-blue-700 dark:text-blue-300">Access</h4>
                        <p className="text-sm text-muted-foreground">O(1) - Direct index access</p>
                      </div>
                      <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                        <h4 className="font-medium text-emerald-700 dark:text-emerald-300">Search</h4>
                        <p className="text-sm text-muted-foreground">O(n) - Linear scan</p>
                      </div>
                      <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                        <h4 className="font-medium text-amber-700 dark:text-amber-300">Insert End</h4>
                        <p className="text-sm text-muted-foreground">O(1) amortized</p>
                      </div>
                      <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <h4 className="font-medium text-red-700 dark:text-red-300">Insert Middle</h4>
                        <p className="text-sm text-muted-foreground">O(n) - Shift elements</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Array Operations Code</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`// Array operations
const arr = [1, 2, 3, 4, 5];

// Access - O(1)
console.log(arr[2]); // 3

// Insert at end - O(1) amortized
arr.push(6); // [1, 2, 3, 4, 5, 6]

// Insert at beginning - O(n)
arr.unshift(0); // [0, 1, 2, 3, 4, 5, 6]

// Insert at index - O(n)
arr.splice(3, 0, 2.5); // [0, 1, 2, 2.5, 3, 4, 5, 6]

// Delete from end - O(1)
arr.pop(); // [0, 1, 2, 2.5, 3, 4, 5]

// Delete from index - O(n)
arr.splice(2, 1); // [0, 1, 2.5, 3, 4, 5]`}
                    language="typescript"
                    title="Array Operations"
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= TREES TAB ============= */}
            <TabsContent value="trees" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle>BST Traversal</CardTitle>
                    <CardDescription>Inorder, Preorder, Postorder</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <TreeVisualizer />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>BST Insert Animation</CardTitle>
                    <CardDescription>Watch nodes being inserted into BST</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <BSTOperationsVisualizer />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Tree Types</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 bg-violet-50 dark:bg-violet-900/20 rounded-lg">
                      <h4 className="font-medium text-violet-700 dark:text-violet-300">Binary Tree</h4>
                      <p className="text-sm text-muted-foreground">Each node has at most 2 children</p>
                    </div>
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                      <h4 className="font-medium text-emerald-700 dark:text-emerald-300">Binary Search Tree</h4>
                      <p className="text-sm text-muted-foreground">Left &lt; Root &lt; Right</p>
                    </div>
                    <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                      <h4 className="font-medium text-amber-700 dark:text-amber-300">AVL Tree</h4>
                      <p className="text-sm text-muted-foreground">Self-balancing, height difference ≤ 1</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>BST Implementation</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`class TreeNode {
  value: number;
  left: TreeNode | null = null;
  right: TreeNode | null = null;
  
  constructor(value: number) {
    this.value = value;
  }
}

class BST {
  root: TreeNode | null = null;
  
  insert(value: number): void {
    const newNode = new TreeNode(value);
    if (!this.root) {
      this.root = newNode;
      return;
    }
    
    let current = this.root;
    while (true) {
      if (value < current.value) {
        if (!current.left) { current.left = newNode; break; }
        current = current.left;
      } else {
        if (!current.right) { current.right = newNode; break; }
        current = current.right;
      }
    }
  }
  
  // Inorder: Left -> Root -> Right
  inorder(node: TreeNode | null = this.root): number[] {
    if (!node) return [];
    return [...this.inorder(node.left), node.value, ...this.inorder(node.right)];
  }
}`}
                    language="typescript"
                    title="Binary Search Tree"
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= HEAPS TAB ============= */}
            <TabsContent value="heaps" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Max Heap</CardTitle>
                    <CardDescription>Parent ≥ Children property</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <HeapVisualizer />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Heap Properties</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <h4 className="font-medium text-blue-700 dark:text-blue-300">Complete Binary Tree</h4>
                      <p className="text-sm text-muted-foreground">All levels filled except possibly last</p>
                    </div>
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                      <h4 className="font-medium text-emerald-700 dark:text-emerald-300">Heap Property</h4>
                      <p className="text-sm text-muted-foreground">Parent ≥ children (max) or ≤ children (min)</p>
                    </div>
                    <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                      <h4 className="font-medium text-amber-700 dark:text-amber-300">Array Representation</h4>
                      <p className="text-sm text-muted-foreground">Parent at i, children at 2i+1, 2i+2</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Heap Implementation</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`class MaxHeap {
  private heap: number[] = [];
  
  insert(value: number): void {
    this.heap.push(value);
    this.heapifyUp(this.heap.length - 1);
  }
  
  private heapifyUp(index: number): void {
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      if (this.heap[parentIndex] >= this.heap[index]) break;
      [this.heap[parentIndex], this.heap[index]] = [this.heap[index], this.heap[parentIndex]];
      index = parentIndex;
    }
  }
  
  extractMax(): number | undefined {
    if (this.heap.length === 0) return undefined;
    if (this.heap.length === 1) return this.heap.pop();
    
    const max = this.heap[0];
    this.heap[0] = this.heap.pop()!;
    this.heapifyDown(0);
    return max;
  }
  
  private heapifyDown(index: number): void {
    const length = this.heap.length;
    while (true) {
      const left = 2 * index + 1;
      const right = 2 * index + 2;
      let largest = index;
      
      if (left < length && this.heap[left] > this.heap[largest]) largest = left;
      if (right < length && this.heap[right] > this.heap[largest]) largest = right;
      if (largest === index) break;
      
      [this.heap[index], this.heap[largest]] = [this.heap[largest], this.heap[index]];
      index = largest;
    }
  }
}`}
                    language="typescript"
                    title="Max Heap"
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= GRAPHS TAB ============= */}
            <TabsContent value="graphs" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>BFS Traversal</CardTitle>
                    <CardDescription>Level-by-level exploration</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <GraphVisualizer algorithm="bfs" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>DFS Traversal</CardTitle>
                    <CardDescription>Depth-first exploration</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <GraphVisualizer algorithm="dfs" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Dijkstra's Algorithm</CardTitle>
                    <CardDescription>Shortest path with weights</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <DijkstraVisualizer />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Topological Sort</CardTitle>
                    <CardDescription>Ordering with dependencies</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <TopoSortVisualizer />
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Graph Algorithms Code</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`// BFS Implementation
function bfs(graph: Map<string, string[]>, start: string): string[] {
  const visited = new Set<string>();
  const queue: string[] = [start];
  const result: string[] = [];
  
  while (queue.length > 0) {
    const node = queue.shift()!;
    if (visited.has(node)) continue;
    
    visited.add(node);
    result.push(node);
    
    for (const neighbor of graph.get(node) || []) {
      if (!visited.has(neighbor)) {
        queue.push(neighbor);
      }
    }
  }
  
  return result;
}

// DFS Implementation
function dfs(graph: Map<string, string[]>, start: string): string[] {
  const visited = new Set<string>();
  const result: string[] = [];
  
  function dfsHelper(node: string) {
    if (visited.has(node)) return;
    visited.add(node);
    result.push(node);
    
    for (const neighbor of graph.get(node) || []) {
      dfsHelper(neighbor);
    }
  }
  
  dfsHelper(start);
  return result;
}`}
                    language="typescript"
                    title="Graph Traversals"
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= LINKED LIST TAB ============= */}
            <TabsContent value="linkedlist" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle>Singly Linked List</CardTitle>
                    <CardDescription>Traversal operations animation</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <LinkedListVisualizer type="singly" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Linked List Types</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 bg-violet-50 dark:bg-violet-900/20 rounded-lg">
                      <h4 className="font-medium text-violet-700 dark:text-violet-300">Singly Linked</h4>
                      <p className="text-sm text-muted-foreground">Each node points to next only</p>
                    </div>
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                      <h4 className="font-medium text-emerald-700 dark:text-emerald-300">Doubly Linked</h4>
                      <p className="text-sm text-muted-foreground">Points to both next and previous</p>
                    </div>
                    <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                      <h4 className="font-medium text-amber-700 dark:text-amber-300">Circular Linked</h4>
                      <p className="text-sm text-muted-foreground">Last node points back to first</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Operations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded text-sm">
                      <span>Insert Head</span>
                      <span className="text-muted-foreground">O(1)</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded text-sm">
                      <span>Insert Tail</span>
                      <span className="text-muted-foreground">O(n) / O(1)*</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded text-sm">
                      <span>Delete Head</span>
                      <span className="text-muted-foreground">O(1)</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded text-sm">
                      <span>Search</span>
                      <span className="text-muted-foreground">O(n)</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Linked List Implementation</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`class ListNode<T> {
  value: T;
  next: ListNode<T> | null = null;
  
  constructor(value: T) {
    this.value = value;
  }
}

class LinkedList<T> {
  head: ListNode<T> | null = null;
  private tail: ListNode<T> | null = null;
  
  append(value: T): void {
    const newNode = new ListNode(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      return;
    }
    this.tail!.next = newNode;
    this.tail = newNode;
  }
  
  prepend(value: T): void {
    const newNode = new ListNode(value);
    newNode.next = this.head;
    this.head = newNode;
    if (!this.tail) this.tail = newNode;
  }
  
  delete(value: T): boolean {
    if (!this.head) return false;
    
    if (this.head.value === value) {
      this.head = this.head.next;
      return true;
    }
    
    let current = this.head;
    while (current.next) {
      if (current.next.value === value) {
        current.next = current.next.next;
        if (!current.next) this.tail = current;
        return true;
      }
      current = current.next;
    }
    return false;
  }
}`}
                    language="typescript"
                    title="Linked List"
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= STACK & QUEUE TAB ============= */}
            <TabsContent value="stack-queue" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Stack (LIFO)</CardTitle>
                    <CardDescription>Last In, First Out</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <StackVisualizer />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Queue (FIFO)</CardTitle>
                    <CardDescription>First In, First Out</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <QueueVisualizer />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Stack Applications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-violet-500" />
                        Undo/Redo functionality
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-violet-500" />
                        Function call stack
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-violet-500" />
                        Expression evaluation
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-violet-500" />
                        Browser history
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Queue Applications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        Task scheduling
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        BFS traversal
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        Print queue
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        Message queues
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Stack & Queue Implementation</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`class Stack<T> {
  private items: T[] = [];
  
  push(item: T): void { this.items.push(item); }
  pop(): T | undefined { return this.items.pop(); }
  peek(): T | undefined { return this.items[this.items.length - 1]; }
  isEmpty(): boolean { return this.items.length === 0; }
}

class Queue<T> {
  private items: T[] = [];
  
  enqueue(item: T): void { this.items.push(item); }
  dequeue(): T | undefined { return this.items.shift(); }
  front(): T | undefined { return this.items[0]; }
  isEmpty(): boolean { return this.items.length === 0; }
}`}
                    language="typescript"
                    title="Stack & Queue"
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= HASH TABLE TAB ============= */}
            <TabsContent value="hashtable" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle>Hash Table with Chaining</CardTitle>
                    <CardDescription>Collision handling visualization</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <HashTableVisualizer />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Collision Resolution</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 bg-violet-50 dark:bg-violet-900/20 rounded-lg">
                      <h4 className="font-medium text-violet-700 dark:text-violet-300">Chaining</h4>
                      <p className="text-sm text-muted-foreground">Linked list at each bucket</p>
                    </div>
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                      <h4 className="font-medium text-emerald-700 dark:text-emerald-300">Linear Probing</h4>
                      <p className="text-sm text-muted-foreground">Find next empty slot</p>
                    </div>
                    <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                      <h4 className="font-medium text-amber-700 dark:text-amber-300">Double Hashing</h4>
                      <p className="text-sm text-muted-foreground">Use second hash function</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Hash Table Operations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded text-sm">
                      <span>Insert</span>
                      <span className="text-muted-foreground">O(1) avg</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded text-sm">
                      <span>Search</span>
                      <span className="text-muted-foreground">O(1) avg</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded text-sm">
                      <span>Delete</span>
                      <span className="text-muted-foreground">O(1) avg</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Hash Table Implementation</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`class HashTable<K, V> {
  private table: Map<number, [K, V][]> = new Map();
  private size = 10;
  
  private hash(key: K): number {
    const str = String(key);
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
    }
    return Math.abs(hash) % this.size;
  }
  
  set(key: K, value: V): void {
    const index = this.hash(key);
    const bucket = this.table.get(index) || [];
    const existing = bucket.findIndex(([k]) => k === key);
    
    if (existing >= 0) bucket[existing] = [key, value];
    else bucket.push([key, value]);
    
    this.table.set(index, bucket);
  }
  
  get(key: K): V | undefined {
    const bucket = this.table.get(this.hash(key)) || [];
    return bucket.find(([k]) => k === key)?.[1];
  }
}`}
                    language="typescript"
                    title="Hash Table"
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= COMPLEXITY TAB ============= */}
            <TabsContent value="complexity" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="lg:col-span-2">
                  <CardContent className="pt-6">
                    <ComplexityVisualizer />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Space Complexity</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded text-sm">
                      <span>O(1)</span>
                      <span className="text-muted-foreground">Constant - No extra space</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded text-sm">
                      <span>O(n)</span>
                      <span className="text-muted-foreground">Linear - Proportional to input</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded text-sm">
                      <span>O(n²)</span>
                      <span className="text-muted-foreground">Quadratic - Nested structures</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Best Practices</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        Choose algorithms based on input size
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        Consider time-space tradeoffs
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        Profile before optimizing
                      </li>
                    </ul>
                  </CardContent>
                </Card>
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
          <p className="text-sm text-muted-foreground">TechViz - DSA Learning Module</p>
        </div>
      </footer>
    </div>
  )
}
