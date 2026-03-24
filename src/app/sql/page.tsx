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
import { SQLJoinsVisualizer } from '@/components/visualizations/SQLJoinsVisualizer'
import { ArrowLeft, Moon, Sun, Database, Sparkles } from 'lucide-react'

export default function SQLPage() {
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
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
                <Database className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold">SQL & Databases</h1>
                <p className="text-xs text-muted-foreground">Master database concepts</p>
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
            <h2 className="text-3xl font-bold mb-2">SQL & Databases</h2>
            <p className="text-muted-foreground max-w-2xl">
              Learn SQL queries, joins, indexing, and database design principles with interactive examples.
            </p>
          </motion.div>

          {/* Content Tabs */}
          <Tabs defaultValue="joins" className="space-y-6">
            <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0">
              <TabsTrigger value="joins" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">SQL Joins</TabsTrigger>
              <TabsTrigger value="basics" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">SQL Basics</TabsTrigger>
              <TabsTrigger value="indexing" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">Indexing</TabsTrigger>
              <TabsTrigger value="normalization" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">Normalization</TabsTrigger>
              <TabsTrigger value="nosql" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">NoSQL</TabsTrigger>
            </TabsList>

            {/* Joins Tab */}
            <TabsContent value="joins" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>SQL Joins Visualized</CardTitle>
                  <CardDescription>Understanding different types of joins with Venn diagrams</CardDescription>
                </CardHeader>
                <CardContent>
                  <SQLJoinsVisualizer />
                </CardContent>
              </Card>

              <div className="grid lg:grid-cols-2 gap-6">
                <ConceptCard
                  title="INNER JOIN"
                  description="Returns matching rows from both tables"
                  definition="INNER JOIN returns only the rows where there is a match in both tables based on the join condition."
                  codeExample={{
                    code: `-- Get all orders with customer info
SELECT customers.name, orders.order_date
FROM customers
INNER JOIN orders 
  ON customers.id = orders.customer_id;`,
                    language: 'sql',
                    title: 'Inner Join'
                  }}
                  realWorldExample="Finding customers who have placed orders - only shows customers with at least one order."
                />

                <ConceptCard
                  title="LEFT JOIN"
                  description="Returns all rows from left table and matching from right"
                  definition="LEFT JOIN returns all rows from the left table and matched rows from the right table. Unmatched rows get NULL values."
                  codeExample={{
                    code: `-- All customers and their orders (if any)
SELECT customers.name, orders.order_date
FROM customers
LEFT JOIN orders 
  ON customers.id = orders.customer_id;`,
                    language: 'sql',
                    title: 'Left Join'
                  }}
                  realWorldExample="Listing all customers including those who haven't placed any orders yet."
                />
              </div>
            </TabsContent>

            {/* Basics Tab */}
            <TabsContent value="basics" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <ConceptCard
                  title="SELECT Statement"
                  description="Retrieve data from database"
                  definition="SELECT is used to retrieve data from one or more tables in a database."
                  codeExample={{
                    code: `-- Basic SELECT
SELECT * FROM users;

-- SELECT with conditions
SELECT name, email 
FROM users 
WHERE age > 18 
ORDER BY name ASC
LIMIT 10;`,
                    language: 'sql',
                    title: 'SELECT Examples'
                  }}
                  keyPoints={[
                    { title: 'SELECT', description: 'Choose columns to retrieve' },
                    { title: 'FROM', description: 'Specify the table' },
                    { title: 'WHERE', description: 'Filter rows based on conditions' },
                    { title: 'ORDER BY', description: 'Sort results' }
                  ]}
                />

                <ConceptCard
                  title="INSERT, UPDATE, DELETE"
                  description="Modify data in database"
                  definition="These statements are used to add, modify, or remove data from tables."
                  codeExample={{
                    code: `-- INSERT
INSERT INTO users (name, email, age)
VALUES ('John Doe', 'john@example.com', 25);

-- UPDATE
UPDATE users
SET age = 26
WHERE name = 'John Doe';

-- DELETE
DELETE FROM users
WHERE id = 5;`,
                    language: 'sql',
                    title: 'CRUD Operations'
                  }}
                  keyPoints={[
                    { title: 'INSERT', description: 'Add new rows to a table' },
                    { title: 'UPDATE', description: 'Modify existing rows' },
                    { title: 'DELETE', description: 'Remove rows from a table' }
                  ]}
                />

                <ConceptCard
                  title="Aggregation Functions"
                  description="Calculate values across multiple rows"
                  definition="Aggregate functions perform calculations on a set of values and return a single value."
                  codeExample={{
                    code: `-- Count rows
SELECT COUNT(*) FROM orders;

-- Average price
SELECT AVG(price) FROM products;

-- Group by category
SELECT category, COUNT(*) as count,
       SUM(price) as total
FROM products
GROUP BY category
HAVING COUNT(*) > 5;`,
                    language: 'sql',
                    title: 'Aggregation'
                  }}
                  keyPoints={[
                    { title: 'COUNT()', description: 'Count number of rows' },
                    { title: 'SUM()', description: 'Calculate sum of values' },
                    { title: 'AVG()', description: 'Calculate average' },
                    { title: 'GROUP BY', description: 'Group rows for aggregation' }
                  ]}
                />

                <ConceptCard
                  title="Subqueries"
                  description="Nested queries for complex operations"
                  definition="A subquery is a query nested inside another query, used for complex data retrieval."
                  codeExample={{
                    code: `-- Find users who ordered product X
SELECT name FROM users
WHERE id IN (
  SELECT user_id FROM orders
  WHERE product_id = (
    SELECT id FROM products
    WHERE name = 'Product X'
  )
);

-- Correlated subquery
SELECT name, salary
FROM employees e1
WHERE salary > (
  SELECT AVG(salary)
  FROM employees e2
  WHERE e2.department = e1.department
);`,
                    language: 'sql',
                    title: 'Subqueries'
                  }}
                />
              </div>
            </TabsContent>

            {/* Indexing Tab */}
            <TabsContent value="indexing" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <ConceptCard
                  title="Database Indexes"
                  description="Speed up data retrieval"
                  definition="An index is a data structure that improves the speed of data retrieval operations on a database table at the cost of additional storage and slower writes."
                  codeExample={{
                    code: `-- Create an index
CREATE INDEX idx_user_email 
ON users(email);

-- Create a composite index
CREATE INDEX idx_order_date_status
ON orders(order_date, status);

-- Drop an index
DROP INDEX idx_user_email;`,
                    language: 'sql',
                    title: 'Index Operations'
                  }}
                  keyPoints={[
                    { title: 'B-Tree Index', description: 'Default for most databases, good for range queries' },
                    { title: 'Hash Index', description: 'Fast for equality comparisons only' },
                    { title: 'Composite Index', description: 'Index on multiple columns' },
                    { title: 'Trade-off', description: 'Faster reads, slower writes, more storage' }
                  ]}
                  realWorldExample="Like a book index - instead of reading every page to find a topic, you look up the index to find the exact page number."
                />

                <Card>
                  <CardHeader>
                    <CardTitle>When to Use Indexes</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                      <h4 className="font-medium text-emerald-700 dark:text-emerald-300">✓ Good Candidates</h4>
                      <ul className="text-sm text-muted-foreground mt-1 space-y-1">
                        <li>• Columns in WHERE clauses</li>
                        <li>• Columns used in JOINs</li>
                        <li>• Columns in ORDER BY</li>
                        <li>• High-cardinality columns</li>
                      </ul>
                    </div>
                    <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <h4 className="font-medium text-red-700 dark:text-red-300">✗ Avoid Indexing</h4>
                      <ul className="text-sm text-muted-foreground mt-1 space-y-1">
                        <li>• Small tables</li>
                        <li>• Frequently updated columns</li>
                        <li>• Low-cardinality columns</li>
                        <li>• Columns with many NULLs</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Normalization Tab */}
            <TabsContent value="normalization" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="outline">1NF</Badge>
                      First Normal Form
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Each column contains atomic (indivisible) values, and each row is unique.
                    </p>
                    <div className="p-2 bg-muted rounded text-xs">
                      <strong>Before:</strong> phone: "555-1234, 555-5678"<br/>
                      <strong>After:</strong> Separate rows for each phone
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="outline">2NF</Badge>
                      Second Normal Form
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Meets 1NF and all non-key attributes are fully dependent on the primary key.
                    </p>
                    <div className="p-2 bg-muted rounded text-xs">
                      Remove partial dependencies - split tables so each column depends on the entire key.
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="outline">3NF</Badge>
                      Third Normal Form
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Meets 2NF and no transitive dependencies exist.
                    </p>
                    <div className="p-2 bg-muted rounded text-xs">
                      If A → B and B → C, then A → C is a transitive dependency to be removed.
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* NoSQL Tab */}
            <TabsContent value="nosql" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>SQL (Relational)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm space-y-2">
                      <li>• Structured data in tables</li>
                      <li>• Fixed schema</li>
                      <li>• ACID transactions</li>
                      <li>• Vertical scaling</li>
                      <li>• Complex queries (JOINs)</li>
                    </ul>
                    <Badge className="mt-3" variant="secondary">PostgreSQL, MySQL</Badge>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>MongoDB (Document)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm space-y-2">
                      <li>• JSON-like documents</li>
                      <li>• Flexible schema</li>
                      <li>• Horizontal scaling</li>
                      <li>• Embedded documents</li>
                      <li>• Great for content management</li>
                    </ul>
                    <Badge className="mt-3" variant="secondary">Document Store</Badge>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Redis (Key-Value)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm space-y-2">
                      <li>• Key-value pairs</li>
                      <li>• In-memory storage</li>
                      <li>• Extremely fast</li>
                      <li>• TTL support</li>
                      <li>• Perfect for caching</li>
                    </ul>
                    <Badge className="mt-3" variant="secondary">Cache, Sessions</Badge>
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
          <p className="text-sm text-muted-foreground">TechViz - SQL Learning Module</p>
        </div>
      </footer>
    </div>
  )
}
