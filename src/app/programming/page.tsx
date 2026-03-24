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
import { ArrowLeft, Moon, Sun, Code2, Sparkles } from 'lucide-react'

export default function ProgrammingPage() {
  const [darkMode, setDarkMode] = useState(false)
  const [activePrinciple, setActivePrinciple] = useState('encapsulation')

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const oopPrinciples = {
    encapsulation: {
      icon: '🔒',
      name: 'Encapsulation',
      description: 'Bundling data and methods that operate on the data within a single unit (class), hiding internal state from outside access.',
      code: `class BankAccount {
  private balance: number = 0;
  
  deposit(amount: number): void {
    if (amount > 0) {
      this.balance += amount;
    }
  }
  
  getBalance(): number {
    return this.balance;
  }
}

const account = new BankAccount();
account.deposit(100);
console.log(account.getBalance()); // 100`
    },
    inheritance: {
      icon: '🌳',
      name: 'Inheritance',
      description: 'A mechanism where a new class inherits properties and behaviors from an existing class, enabling code reuse.',
      code: `class Animal {
  constructor(public name: string) {}
  
  speak(): void {
    console.log("Some sound");
  }
}

class Dog extends Animal {
  speak(): void {
    console.log(\`\${this.name} says: Woof!\`);
  }
}

const dog = new Dog("Rex");
dog.speak(); // Rex says: Woof!`
    },
    polymorphism: {
      icon: '🔄',
      name: 'Polymorphism',
      description: 'The ability of objects to take on many forms. Same interface, different implementations.',
      code: `interface Shape {
  area(): number;
}

class Circle implements Shape {
  constructor(private radius: number) {}
  
  area(): number {
    return Math.PI * this.radius ** 2;
  }
}

class Square implements Shape {
  constructor(private side: number) {}
  
  area(): number {
    return this.side ** 2;
  }
}

const shapes: Shape[] = [new Circle(5), new Square(4)];
shapes.forEach(s => console.log(s.area()));`
    },
    abstraction: {
      icon: '🎯',
      name: 'Abstraction',
      description: 'Hiding complex implementation details and showing only essential features of an object.',
      code: `abstract class Vehicle {
  constructor(public brand: string) {}
  
  abstract start(): void;
  
  drive(): void {
    this.start();
    console.log("Driving...");
  }
}

class Car extends Vehicle {
  start(): void {
    console.log(\`\${this.brand} engine started\`);
  }
}

const car = new Car("Toyota");
car.drive(); // Toyota engine started\n// Driving...`
    }
  }

  const designPatterns = [
    { name: 'Singleton', category: 'Creational', description: 'Ensures a class has only one instance with global access point' },
    { name: 'Factory', category: 'Creational', description: 'Creates objects without specifying their concrete class' },
    { name: 'Builder', category: 'Creational', description: 'Constructs complex objects step by step' },
    { name: 'Observer', category: 'Behavioral', description: 'Defines subscription mechanism for events' },
    { name: 'Strategy', category: 'Behavioral', description: 'Defines family of algorithms, makes them interchangeable' },
    { name: 'Decorator', category: 'Structural', description: 'Adds behavior to objects dynamically' }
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
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold">Programming Concepts</h1>
                <p className="text-xs text-muted-foreground">OOP, Design Patterns & Best Practices</p>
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
              Core Concepts
            </Badge>
            <h2 className="text-3xl font-bold mb-2">Programming Concepts</h2>
            <p className="text-muted-foreground max-w-2xl">
              Master object-oriented programming, design patterns, and software engineering principles.
            </p>
          </motion.div>

          {/* Content Tabs */}
          <Tabs defaultValue="oop" className="space-y-6">
            <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0">
              <TabsTrigger value="oop" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-white">OOP Principles</TabsTrigger>
              <TabsTrigger value="patterns" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-white">Design Patterns</TabsTrigger>
              <TabsTrigger value="solid" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-white">SOLID</TabsTrigger>
              <TabsTrigger value="functional" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-white">Functional</TabsTrigger>
            </TabsList>

            {/* OOP Tab */}
            <TabsContent value="oop" className="space-y-6">
              <div className="grid lg:grid-cols-4 gap-2 mb-6">
                {Object.entries(oopPrinciples).map(([key, principle]) => (
                  <Button
                    key={key}
                    onClick={() => setActivePrinciple(key)}
                    variant={activePrinciple === key ? 'default' : 'outline'}
                    className="h-auto py-3 flex flex-col items-center gap-1"
                  >
                    <span className="text-xl">{principle.icon}</span>
                    <span className="text-sm">{principle.name}</span>
                  </Button>
                ))}
              </div>

              <motion.div
                key={activePrinciple}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <span className="text-2xl">{oopPrinciples[activePrinciple as keyof typeof oopPrinciples].icon}</span>
                      {oopPrinciples[activePrinciple as keyof typeof oopPrinciples].name}
                    </CardTitle>
                    <CardDescription>
                      {oopPrinciples[activePrinciple as keyof typeof oopPrinciples].description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <CodeBlock
                      code={oopPrinciples[activePrinciple as keyof typeof oopPrinciples].code}
                      language="typescript"
                      title={oopPrinciples[activePrinciple as keyof typeof oopPrinciples].name}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            {/* Design Patterns Tab */}
            <TabsContent value="patterns" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {designPatterns.map((pattern, idx) => (
                  <Card key={idx}>
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle>{pattern.name}</CardTitle>
                        <Badge variant="outline">{pattern.category}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{pattern.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* SOLID Tab */}
            <TabsContent value="solid" className="space-y-6">
              <div className="grid lg:grid-cols-1 gap-4">
                {[
                  { letter: 'S', name: 'Single Responsibility', description: 'A class should have only one reason to change', example: 'User class handles only user data, UserPersistence handles storage' },
                  { letter: 'O', name: 'Open/Closed', description: 'Open for extension, closed for modification', example: 'Use interfaces to add new functionality without modifying existing code' },
                  { letter: 'L', name: 'Liskov Substitution', description: 'Subtypes must be substitutable for their base types', example: 'A Dog can replace Animal anywhere Animal is expected' },
                  { letter: 'I', name: 'Interface Segregation', description: 'Many specific interfaces are better than one general interface', example: 'Split Printer interface into Print, Scan, Fax interfaces' },
                  { letter: 'D', name: 'Dependency Inversion', description: 'Depend on abstractions, not concretions', example: 'Inject Logger interface instead of concrete ConsoleLogger' }
                ].map((principle, idx) => (
                  <Card key={idx}>
                    <CardContent className="flex items-start gap-4 py-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xl font-bold shrink-0">
                        {principle.letter}
                      </div>
                      <div>
                        <h3 className="font-semibold">{principle.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{principle.description}</p>
                        <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2">
                          Example: {principle.example}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Functional Tab */}
            <TabsContent value="functional" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <ConceptCard
                  title="Pure Functions"
                  description="Functions without side effects"
                  definition="A pure function always returns the same output for the same input and has no side effects."
                  codeExample={{
                    code: `// Pure function - same input = same output
function add(a: number, b: number): number {
  return a + b;
}

// Impure function - depends on external state
let counter = 0;
function increment(): number {
  return ++counter; // Side effect!
}

// Pure version
function pureIncrement(count: number): number {
  return count + 1;
}`,
                    language: 'typescript',
                    title: 'Pure Functions'
                  }}
                  keyPoints={[
                    { title: 'Deterministic', description: 'Same input → same output' },
                    { title: 'No Side Effects', description: 'Does not modify external state' },
                    { title: 'Testable', description: 'Easy to test and reason about' }
                  ]}
                />

                <ConceptCard
                  title="Higher-Order Functions"
                  description="Functions that operate on other functions"
                  definition="A higher-order function takes a function as an argument or returns a function as its result."
                  codeExample={{
                    code: `// Map - transform each element
const doubled = [1, 2, 3].map(x => x * 2);
// [2, 4, 6]

// Filter - keep elements that pass test
const evens = [1, 2, 3, 4].filter(x => x % 2 === 0);
// [2, 4]

// Reduce - accumulate values
const sum = [1, 2, 3, 4].reduce((acc, x) => acc + x, 0);
// 10

// Custom higher-order function
function multiplier(factor: number) {
  return (x: number) => x * factor;
}

const double = multiplier(2);
console.log(double(5)); // 10`,
                    language: 'typescript',
                    title: 'Higher-Order Functions'
                  }}
                />

                <ConceptCard
                  title="Immutability"
                  description="Data that never changes"
                  definition="In functional programming, data structures are immutable. Instead of modifying, we create new copies with changes."
                  codeExample={{
                    code: `// Mutable (avoid)
const person = { name: 'Alice', age: 30 };
person.age = 31; // Mutation!

// Immutable (prefer)
const person = { name: 'Alice', age: 30 };
const olderPerson = { ...person, age: 31 };

// Using Object.freeze for true immutability
const frozenPerson = Object.freeze({ name: 'Bob' });
// frozenPerson.name = 'Alice' // Error in strict mode`,
                    language: 'typescript',
                    title: 'Immutability'
                  }}
                />

                <ConceptCard
                  title="Composition"
                  description="Combining simple functions into complex ones"
                  definition="Function composition is the process of combining two or more functions to produce a new function."
                  codeExample={{
                    code: `// Simple functions
const double = (x: number) => x * 2;
const addOne = (x: number) => x + 1;

// Compose function
const compose = <T>(...fns: ((x: T) => T)[]) => 
  (x: T) => fns.reduceRight((acc, fn) => fn(acc), x);

// Create new function from composition
const doubleThenAddOne = compose(addOne, double);

console.log(doubleThenAddOne(3)); // 7 (3 * 2 + 1)

// Pipe (left to right)
const pipe = <T>(...fns: ((x: T) => T)[]) => 
  (x: T) => fns.reduce((acc, fn) => fn(acc), x);

const addOneThenDouble = pipe(addOne, double);
console.log(addOneThenDouble(3)); // 8 ((3 + 1) * 2)`,
                    language: 'typescript',
                    title: 'Function Composition'
                  }}
                />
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
          <p className="text-sm text-muted-foreground">TechViz - Programming Concepts</p>
        </div>
      </footer>
    </div>
  )
}
