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
  PointerVisualizer,
  MemoryLayoutVisualizer,
  SmartPointerVisualizer,
  VirtualFunctionVisualizer,
  TemplateVisualizer,
  RAIIVisualizer,
  STLContainerVisualizer,
  MoveSemanticsVisualizer,
  LambdaVisualizer,
  ConstructorOrderVisualizer,
  IteratorVisualizer,
  NamespaceVisualizer
} from '@/components/visualizations/CppVisualizers'
import {
  ArrowLeft,
  Moon,
  Sun,
  Sparkles,
  Code2,
  BookOpen,
  Zap,
  CheckCircle
} from 'lucide-react'

export default function CppPage() {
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
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold">C++ Programming</h1>
                <p className="text-xs text-muted-foreground">Complete Language Guide</p>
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
              C++ Mastery
            </Badge>
            <h2 className="text-3xl font-bold mb-2">C++ Programming Language</h2>
            <p className="text-muted-foreground max-w-2xl">
              Learn C++ from basics to advanced with simple code examples, clear explanations, 
              and interactive visualizations.
            </p>
          </motion.div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Concepts', value: '25+', icon: BookOpen },
              { label: 'Code Examples', value: '100+', icon: Code2 },
              { label: 'Visualizations', value: '12', icon: Zap },
              { label: 'Methods Covered', value: '200+', icon: CheckCircle }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-4 bg-card border rounded-lg text-center"
              >
                <stat.icon className="w-5 h-5 mx-auto mb-2 text-primary" />
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Content Tabs */}
          <Tabs defaultValue="basics" className="space-y-6">
            <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0">
              <TabsTrigger value="basics" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">Basics</TabsTrigger>
              <TabsTrigger value="arrays" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">Arrays</TabsTrigger>
              <TabsTrigger value="functions" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">Functions</TabsTrigger>
              <TabsTrigger value="pointers" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">Pointers</TabsTrigger>
              <TabsTrigger value="oop" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">OOP</TabsTrigger>
              <TabsTrigger value="templates" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">Templates</TabsTrigger>
              <TabsTrigger value="stl" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">STL</TabsTrigger>
              <TabsTrigger value="sorting" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">Sorting</TabsTrigger>
              <TabsTrigger value="searching" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">Searching</TabsTrigger>
              <TabsTrigger value="modern" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">Modern C++</TabsTrigger>
              <TabsTrigger value="advanced" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">Advanced</TabsTrigger>
            </TabsList>

            {/* ============= BASICS TAB ============= */}
            <TabsContent value="basics" className="space-y-6">
              
              {/* Data Types */}
              <Card>
                <CardHeader>
                  <CardTitle>Data Types in C++</CardTitle>
                  <CardDescription>Fundamental data types with their sizes and ranges</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">What is a Data Type?</h4>
                    <p className="text-sm text-muted-foreground">
                      A data type tells the compiler what kind of value a variable will store. 
                      It determines the size of memory allocated and how the data is interpreted.
                    </p>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border">
                      <thead className="bg-muted">
                        <tr>
                          <th className="text-left p-3 border">Type</th>
                          <th className="text-left p-3 border">Size</th>
                          <th className="text-left p-3 border">Range</th>
                          <th className="text-left p-3 border">Example</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border">
                          <td className="p-3 border font-mono">int</td>
                          <td className="p-3 border">4 bytes</td>
                          <td className="p-3 border">-2,147,483,648 to 2,147,483,647</td>
                          <td className="p-3 border font-mono">int age = 25;</td>
                        </tr>
                        <tr className="border">
                          <td className="p-3 border font-mono">float</td>
                          <td className="p-3 border">4 bytes</td>
                          <td className="p-3 border">7 decimal digits precision</td>
                          <td className="p-3 border font-mono">float price = 19.99f;</td>
                        </tr>
                        <tr className="border">
                          <td className="p-3 border font-mono">double</td>
                          <td className="p-3 border">8 bytes</td>
                          <td className="p-3 border">15 decimal digits precision</td>
                          <td className="p-3 border font-mono">double pi = 3.14159;</td>
                        </tr>
                        <tr className="border">
                          <td className="p-3 border font-mono">char</td>
                          <td className="p-3 border">1 byte</td>
                          <td className="p-3 border">-128 to 127 or 0 to 255</td>
                          <td className="p-3 border font-mono">char grade = 'A';</td>
                        </tr>
                        <tr className="border">
                          <td className="p-3 border font-mono">bool</td>
                          <td className="p-3 border">1 byte</td>
                          <td className="p-3 border">true or false</td>
                          <td className="p-3 border font-mono">bool pass = true;</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <CodeBlock
                    code={`// Integer Types
int num = 42;                  // Standard integer (4 bytes)
short s = 100;                 // Short integer (2 bytes)
long l = 100000L;              // Long integer (4/8 bytes)
long long ll = 9223372036854775807LL;  // Very large (8 bytes)

// Floating Point Types
float f = 3.14f;               // Single precision (4 bytes)
double d = 3.14159265359;      // Double precision (8 bytes)
long double ld = 3.14159265359L;  // Extended precision

// Character Types
char c = 'A';                  // Single character
char str[] = "Hello";          // C-style string
wchar_t wc = L'A';             // Wide character

// Boolean Type
bool b1 = true;                // True value (1)
bool b2 = false;               // False value (0)

// Type Modifiers
unsigned int positive = 42;    // Only positive values (0 to 4,294,967,295)
signed int negative = -42;     // Can be negative (default)

// Auto Keyword (C++11) - Compiler deduces type
auto x = 42;                   // int
auto y = 3.14;                 // double
auto z = "hello";              // const char*

// Const - Value cannot be changed
const double PI = 3.14159;
const int MAX_SIZE = 100;`}
                    language="cpp"
                    title="Data Types Examples"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>

              {/* Variables */}
              <Card>
                <CardHeader>
                  <CardTitle>Variables</CardTitle>
                  <CardDescription>Declaring and using variables</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">What is a Variable?</h4>
                    <p className="text-sm text-muted-foreground">
                      A variable is a named memory location that stores a value. 
                      You must declare a variable with its type before using it.
                    </p>
                  </div>

                  <CodeBlock
                    code={`// Variable Declaration
int age;                       // Declare without value (uninitialized)
int score = 100;               // Declare with initial value

// Multiple Declarations
int x, y, z;                   // Multiple variables of same type
int a = 1, b = 2, c = 3;       // Multiple with values

// Uniform Initialization (C++11) - Safer
int count{0};                  // Brace initialization
double price{99.99};
string name{"Alice"};

// Variable Scope
int globalVar = 100;           // Global - accessible everywhere

void myFunction() {
    int localVar = 50;         // Local - only in this function
    
    static int staticVar = 0;  // Static - keeps value between calls
    staticVar++;
    
    {
        int blockVar = 25;     // Block scope - only in these braces
    }
    // blockVar destroyed here
}

// Constants
const int MAX = 100;           // Cannot be changed
const double PI = 3.14159;

// constexpr - Computed at compile time
constexpr int square(int x) { return x * x; }
constexpr int result = square(5);  // 25, computed at compile time

// References - Alias to another variable
int original = 42;
int& ref = original;           // ref is now another name for original
ref = 100;                     // original is now 100

const int& constRef = original; // Reference that cannot modify value`}
                    language="cpp"
                    title="Variables"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>

              {/* Control Flow */}
              <Card>
                <CardHeader>
                  <CardTitle>Control Flow - If/Else & Switch</CardTitle>
                  <CardDescription>Conditional statements</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">Control Flow</h4>
                    <p className="text-sm text-muted-foreground">
                      Control flow statements allow your program to make decisions 
                      and execute different code based on conditions.
                    </p>
                  </div>

                  <CodeBlock
                    code={`// IF-ELSE Statement
int score = 85;

if (score >= 90) {
    cout << "Grade: A";
}
else if (score >= 80) {
    cout << "Grade: B";
}
else if (score >= 70) {
    cout << "Grade: C";
}
else {
    cout << "Grade: F";
}

// Ternary Operator (Short if-else)
string result = (score >= 60) ? "Pass" : "Fail";

// SWITCH Statement
int day = 3;
switch (day) {
    case 1: cout << "Monday"; break;
    case 2: cout << "Tuesday"; break;
    case 3: cout << "Wednesday"; break;
    case 4: cout << "Thursday"; break;
    case 5: cout << "Friday"; break;
    default: cout << "Weekend";
}

// Multiple Cases Together
char grade = 'B';
switch (grade) {
    case 'A':
    case 'B':
    case 'C':
        cout << "Pass";
        break;
    default:
        cout << "Fail";
}`}
                    language="cpp"
                    title="If/Else and Switch"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>

              {/* Loops */}
              <Card>
                <CardHeader>
                  <CardTitle>Control Flow - Loops</CardTitle>
                  <CardDescription>Repeating code with loops</CardDescription>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`// FOR Loop - When you know iterations
for (int i = 0; i < 5; i++) {
    cout << i << " ";    // Output: 0 1 2 3 4
}

// Reverse FOR Loop
for (int i = 5; i > 0; i--) {
    cout << i << " ";    // Output: 5 4 3 2 1
}

// Range-based FOR Loop (C++11) - Best for arrays/containers
int arr[] = {1, 2, 3, 4, 5};
for (int x : arr) {
    cout << x << " ";    // Output: 1 2 3 4 5
}

// Modify array elements with reference
for (int& x : arr) {
    x *= 2;              // Doubles each element
}

// WHILE Loop - Condition checked before execution
int i = 0;
while (i < 5) {
    cout << i << " ";
    i++;
}

// DO-WHILE Loop - Executes at least once
int choice;
do {
    cout << "Enter 1 to continue, 0 to exit: ";
    cin >> choice;
} while (choice != 0);

// BREAK - Exit loop early
for (int i = 0; i < 10; i++) {
    if (i == 5) break;   // Stops at i = 5
    cout << i << " ";
}

// CONTINUE - Skip current iteration
for (int i = 0; i < 5; i++) {
    if (i == 2) continue;  // Skips i = 2
    cout << i << " ";      // Output: 0 1 3 4
}`}
                    language="cpp"
                    title="Loops"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>

              {/* Strings */}
              <Card>
                <CardHeader>
                  <CardTitle>Strings</CardTitle>
                  <CardDescription>Text handling with all methods</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">String in C++</h4>
                    <p className="text-sm text-muted-foreground">
                      std::string is a flexible class for handling text. It automatically 
                      manages memory and provides many useful methods.
                    </p>
                  </div>

                  <CodeBlock
                    code={`#include <string>
using namespace std;

// ==================== CREATION ====================
string s1;                      // Empty string
string s2 = "Hello";            // Initialize
string s3("World");             // Constructor
string s4(5, 'a');              // "aaaaa" - 5 characters
string s5 = s2 + " " + s3;      // "Hello World"

// ==================== INPUT ====================
string name;
cin >> name;                    // Single word
getline(cin, name);             // Full line

// ==================== ACCESS ====================
string s = "Hello World";
char c1 = s[0];                 // 'H' - no bounds check
char c2 = s.at(0);              // 'H' - with bounds check
char c3 = s.front();            // 'H' - first character
char c4 = s.back();             // 'd' - last character

// ==================== SIZE/CAPACITY ====================
s.size();                       // 11 - length
s.length();                     // 11 - same as size
s.empty();                      // false - is empty?
s.capacity();                   // allocated space
s.clear();                      // Remove all content

// ==================== MODIFICATION ====================
s.push_back('!');               // Add character to end
s.pop_back();                   // Remove last character
s.append(" World");             // Add string to end
s += "!!!";                     // Operator append
s.insert(5, "X");               // Insert 'X' at position 5
s.erase(5, 3);                  // Remove 3 chars from position 5
s.replace(0, 5, "Hi");          // Replace first 5 chars with "Hi"

// ==================== SEARCH ====================
size_t pos = s.find("World");   // Find "World", returns position
pos = s.find('o');              // Find first 'o'
pos = s.rfind('o');             // Find last 'o'
pos = s.find_first_of("aeiou"); // Find first vowel
pos = s.find("xyz");            // Returns string::npos if not found

// ==================== SUBSTRING ====================
string sub = s.substr(0, 5);    // First 5 characters
string sub2 = s.substr(6);      // From position 6 to end

// ==================== COMPARISON ====================
string a = "apple", b = "banana";
bool eq = (a == b);             // false
bool lt = (a < b);              // true (alphabetical)
int cmp = a.compare(b);         // <0 if a<b, 0 if equal, >0 if a>b

// ==================== CONVERSION ====================
string num = to_string(42);     // "42"
string pi = to_string(3.14);    // "3.140000"
int n = stoi("42");             // 42
double d = stod("3.14");        // 3.14`}
                    language="cpp"
                    title="String Methods"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= ARRAYS TAB ============= */}
            <TabsContent value="arrays" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>C-Style Arrays</CardTitle>
                  <CardDescription>Fixed-size arrays with all operations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">What is an Array?</h4>
                    <p className="text-sm text-muted-foreground">
                      An array stores multiple values of the same type in contiguous memory.
                      Each element is accessed by its index (starting from 0).
                    </p>
                  </div>

                  <CodeBlock
                    code={`// ==================== DECLARATION ====================
int arr[5];                     // 5 elements, uninitialized
int arr2[5] = {1, 2, 3, 4, 5};  // Initialize all
int arr3[5] = {1, 2};           // Rest are 0: {1, 2, 0, 0, 0}
int arr4[] = {1, 2, 3};         // Size deduced: 3
int arr5[5] = {};               // All zeros

// 2D Arrays
int matrix[2][3] = {
    {1, 2, 3},
    {4, 5, 6}
};

// ==================== ACCESS ====================
int nums[5] = {10, 20, 30, 40, 50};
int first = nums[0];            // 10
int last = nums[4];             // 50
nums[2] = 35;                   // Modify element

// Calculate size
int size = sizeof(nums) / sizeof(nums[0]);  // 5

// ==================== TRAVERSE ====================
for (int i = 0; i < 5; i++) {
    cout << nums[i] << " ";
}

// Range-based (C++11)
for (int x : nums) {
    cout << x << " ";
}

// ==================== OPERATIONS ====================

// INSERT at position
void insert(int arr[], int& n, int pos, int value) {
    for (int i = n; i > pos; i--) {
        arr[i] = arr[i-1];      // Shift right
    }
    arr[pos] = value;
    n++;
}

// DELETE at position
void remove(int arr[], int& n, int pos) {
    for (int i = pos; i < n-1; i++) {
        arr[i] = arr[i+1];      // Shift left
    }
    n--;
}

// SEARCH (Linear)
int search(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}

// UPDATE
void update(int arr[], int pos, int value) {
    arr[pos] = value;
}

// REVERSE
void reverse(int arr[], int n) {
    for (int i = 0; i < n/2; i++) {
        swap(arr[i], arr[n-1-i]);
    }
}

// FIND MIN
int findMin(int arr[], int n) {
    int minVal = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] < minVal) minVal = arr[i];
    }
    return minVal;
}

// FIND MAX
int findMax(int arr[], int n) {
    int maxVal = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > maxVal) maxVal = arr[i];
    }
    return maxVal;
}

// SUM
int sum(int arr[], int n) {
    int total = 0;
    for (int i = 0; i < n; i++) {
        total += arr[i];
    }
    return total;
}

// CLEAR (set all to 0)
void clear(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        arr[i] = 0;
    }
}

// COPY
void copyArray(int src[], int dest[], int n) {
    for (int i = 0; i < n; i++) {
        dest[i] = src[i];
    }
}`}
                    language="cpp"
                    title="C-Style Arrays"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>std::array (C++11)</CardTitle>
                  <CardDescription>Fixed-size array container with bounds checking</CardDescription>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`#include <array>
using namespace std;

// ==================== DECLARATION ====================
array<int, 5> arr1;                      // Uninitialized
array<int, 5> arr2 = {1, 2, 3, 4, 5};    // Initialized
array<int, 5> arr3 = {};                 // All zeros

// ==================== ACCESS ====================
array<int, 5> arr = {10, 20, 30, 40, 50};

arr[0];                         // 10 - no bounds check
arr.at(0);                      // 10 - with bounds check
arr.front();                    // 10 - first element
arr.back();                     // 50 - last element
arr.data();                     // Pointer to array

// ==================== SIZE ====================
arr.size();                     // 5
arr.empty();                    // false
arr.max_size();                 // 5

// ==================== MODIFIERS ====================
arr.fill(0);                    // Set all to 0
arr.swap(arr2);                 // Swap with another array

// ==================== ITERATORS ====================
for (auto it = arr.begin(); it != arr.end(); ++it) {
    cout << *it << " ";
}

for (int x : arr) {
    cout << x << " ";
}

// ==================== ALGORITHMS ====================
sort(arr.begin(), arr.end());   // Sort ascending
reverse(arr.begin(), arr.end()); // Reverse
auto it = find(arr.begin(), arr.end(), 30);  // Find element`}
                    language="cpp"
                    title="std::array"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= FUNCTIONS TAB ============= */}
            <TabsContent value="functions" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Functions</CardTitle>
                  <CardDescription>Creating and using functions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">What is a Function?</h4>
                    <p className="text-sm text-muted-foreground">
                      A function is a reusable block of code that performs a specific task.
                      It helps organize code and avoid repetition.
                    </p>
                  </div>

                  <CodeBlock
                    code={`// ==================== BASIC FUNCTION ====================
// Declaration
int add(int a, int b);

// Definition
int add(int a, int b) {
    return a + b;
}

// Call
int result = add(5, 3);         // 8

// ==================== VOID FUNCTION ====================
void greet(string name) {
    cout << "Hello, " << name << "!" << endl;
    // No return needed
}

// ==================== DEFAULT PARAMETERS ====================
int power(int base, int exp = 2) {
    int result = 1;
    for (int i = 0; i < exp; i++) {
        result *= base;
    }
    return result;
}

power(2);                       // 4 (2^2)
power(2, 3);                    // 8 (2^3)

// ==================== FUNCTION OVERLOADING ====================
int add(int a, int b) {
    return a + b;
}

double add(double a, double b) {
    return a + b;
}

int add(int a, int b, int c) {
    return a + b + c;
}

add(1, 2);                      // int version: 3
add(1.5, 2.5);                  // double version: 4.0
add(1, 2, 3);                   // 3 params: 6

// ==================== INLINE FUNCTION ====================
inline int square(int x) {
    return x * x;
}

// ==================== RECURSION ====================
int factorial(int n) {
    if (n <= 1) return 1;       // Base case
    return n * factorial(n - 1); // Recursive case
}

factorial(5);                   // 120

// Fibonacci
int fib(int n) {
    if (n <= 1) return n;
    return fib(n-1) + fib(n-2);
}`}
                    language="cpp"
                    title="Basic Functions"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Parameter Passing</CardTitle>
                  <CardDescription>Different ways to pass parameters</CardDescription>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`// ==================== PASS BY VALUE ====================
// Original NOT modified
void increment(int x) {
    x++;
}

int num = 5;
increment(num);
cout << num;                    // Still 5

// ==================== PASS BY REFERENCE ====================
// Original IS modified
void incrementRef(int& x) {
    x++;
}

int num = 5;
incrementRef(num);
cout << num;                    // 6

// ==================== PASS BY POINTER ====================
void incrementPtr(int* x) {
    (*x)++;
}

int num = 5;
incrementPtr(&num);
cout << num;                    // 6

// ==================== CONST REFERENCE ====================
// Efficient for large objects, prevents modification
void print(const string& s) {
    cout << s << endl;
    // s = "new";               // ERROR: can't modify
}

// ==================== RETURN MULTIPLE VALUES ====================
#include <tuple>

tuple<int, int, int> getStats(int a, int b, int c) {
    int sum = a + b + c;
    int mn = min({a, b, c});
    int mx = max({a, b, c});
    return make_tuple(sum, mn, mx);
}

auto [s, mn, mx] = getStats(3, 1, 2);  // C++17`}
                    language="cpp"
                    title="Parameter Passing"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Lambda Functions (C++11)</CardTitle>
                  <CardDescription>Anonymous functions</CardDescription>
                </CardHeader>
                <CardContent>
                  <LambdaVisualizer />
                  <CodeBlock
                    code={`// Syntax: [capture](params) -> return_type { body }

// Basic Lambda
auto greet = []() {
    cout << "Hello!" << endl;
};
greet();

// With Parameters
auto add = [](int a, int b) {
    return a + b;
};
cout << add(3, 4);              // 7

// Capture by Value
int x = 10;
auto byValue = [x]() {
    return x * 2;
};
cout << byValue();              // 20

// Capture by Reference
auto byRef = [&x]() {
    x *= 2;
};
byRef();
cout << x;                      // 20

// Capture All by Value
auto captureAll = [=]() {
    return x;
};

// Capture All by Reference
auto captureAllRef = [&]() {
    x++;
};

// Mixed Capture
auto mixed = [=, &x]() {
    x++;                        // Modify x by reference
    // Other vars by value
};

// Generic Lambda (C++14)
auto genericAdd = [](auto a, auto b) {
    return a + b;
};
cout << genericAdd(1, 2);       // 3
cout << genericAdd(1.5, 2.5);   // 4.0

// With STL Algorithms
vector<int> v = {1, 2, 3, 4, 5};
for_each(v.begin(), v.end(), [](int x) {
    cout << x << " ";
});

// Filter with lambda
vector<int> even;
copy_if(v.begin(), v.end(), back_inserter(even),
    [](int x) { return x % 2 == 0; });`}
                    language="cpp"
                    title="Lambda Functions"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= POINTERS TAB ============= */}
            <TabsContent value="pointers" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Pointer Basics</CardTitle>
                    <CardDescription>Understanding memory addresses</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <PointerVisualizer />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Memory Layout</CardTitle>
                    <CardDescription>How C++ organizes memory</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <MemoryLayoutVisualizer />
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Pointers</CardTitle>
                  <CardDescription>All pointer operations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">What is a Pointer?</h4>
                    <p className="text-sm text-muted-foreground">
                      A pointer is a variable that stores the memory address of another variable.
                      Use & to get address and * to access the value at that address.
                    </p>
                  </div>

                  <CodeBlock
                    code={`// ==================== BASICS ====================
int x = 42;
int* ptr = &x;                  // ptr stores address of x

cout << x;                      // 42 (value)
cout << &x;                     // 0x... (address of x)
cout << ptr;                    // 0x... (same as &x)
cout << *ptr;                   // 42 (dereference - value at address)

*ptr = 100;                     // Modify x through pointer
cout << x;                      // 100

// ==================== DECLARATIONS ====================
int* p1;                        // Pointer to int
int *p2;                        // Same (style preference)
int *p3, *p4;                   // Two pointers
int *p5, p6;                    // p5 is pointer, p6 is int!

// Null Pointers
int* np = nullptr;              // C++11 (preferred)
int* np2 = NULL;                // C-style (avoid)

if (np == nullptr) {
    cout << "Pointer is null";
}

// ==================== POINTER ARITHMETIC ====================
int arr[] = {10, 20, 30, 40, 50};
int* p = arr;                   // Points to arr[0]

cout << *p;                     // 10
cout << *(p + 1);               // 20 (next element)
cout << *(p + 2);               // 30

p++;                            // Now points to arr[1]
cout << *p;                     // 20

// ==================== CONST POINTERS ====================
int a = 10, b = 20;

// Pointer to const (can't modify value)
const int* p1 = &a;
// *p1 = 20;                    // ERROR
p1 = &b;                        // OK

// Const pointer (can't change address)
int* const p2 = &a;
*p2 = 30;                       // OK
// p2 = &b;                     // ERROR

// Both const
const int* const p3 = &a;

// ==================== VOID POINTER ====================
void* vp;                       // Can point to any type
int i = 42;
double d = 3.14;
vp = &i;
vp = &d;
cout << *(double*)vp;           // Must cast to use

// ==================== POINTER TO POINTER ====================
int x = 42;
int* p = &x;
int** pp = &p;                  // Pointer to pointer

cout << **pp;                   // 42`}
                    language="cpp"
                    title="Pointer Operations"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Dynamic Memory</CardTitle>
                  <CardDescription>Heap allocation</CardDescription>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`// ==================== NEW/DELETE ====================

// Single variable
int* p = new int;               // Allocate on heap
*p = 42;
delete p;                       // Free memory
p = nullptr;                    // Good practice

// With initialization
int* p2 = new int(42);          // Allocate and initialize
int* p3 = new int{42};          // C++11 brace init

// Arrays
int* arr = new int[5];          // Array of 5 ints
arr[0] = 10;
delete[] arr;                   // Must use delete[] for arrays!

// Array with init (C++11)
int* arr2 = new int[5]{1, 2, 3, 4, 5};

// 2D Array
int** matrix = new int*[3];
for (int i = 0; i < 3; i++) {
    matrix[i] = new int[4];
}
// Free in reverse order
for (int i = 0; i < 3; i++) {
    delete[] matrix[i];
}
delete[] matrix;

// ==================== SMART POINTERS ====================
#include <memory>

// unique_ptr - Exclusive ownership
auto up = make_unique<int>(42); // C++14
cout << *up;                    // 42
// auto up2 = up;               // ERROR: can't copy
auto up2 = move(up);            // OK: transfer ownership

// shared_ptr - Shared ownership
auto sp1 = make_shared<int>(42);
auto sp2 = sp1;                 // OK: reference count = 2
cout << sp1.use_count();        // 2

// weak_ptr - Non-owning observer
weak_ptr<int> wp = sp1;
if (auto locked = wp.lock()) {
    cout << *locked;            // Safe access
}`}
                    language="cpp"
                    title="Dynamic Memory"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Smart Pointers (C++11)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <SmartPointerVisualizer />
                  <RAIIVisualizer />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= OOP TAB ============= */}
            <TabsContent value="oop" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Classes and Objects</CardTitle>
                  <CardDescription>Object-oriented programming</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">What is a Class?</h4>
                    <p className="text-sm text-muted-foreground">
                      A class is a blueprint for creating objects. It contains data (variables)
                      and functions (methods) that operate on that data.
                    </p>
                  </div>

                  <CodeBlock
                    code={`class Person {
private:                        // Only accessible within class
    string name;
    int age;
    
public:                         // Accessible everywhere
    // Constructor
    Person(string n, int a) {
        name = n;
        age = a;
    }
    
    // Default constructor
    Person() {
        name = "Unknown";
        age = 0;
    }
    
    // Destructor
    ~Person() {
        cout << "Person destroyed" << endl;
    }
    
    // Getters (accessors)
    string getName() { return name; }
    int getAge() { return age; }
    
    // Setters (mutators)
    void setName(string n) { name = n; }
    void setAge(int a) { 
        if (a >= 0) age = a; 
    }
    
    // Method
    void display() {
        cout << name << ", " << age << " years old" << endl;
    }
};

// ==================== USAGE ====================
Person p1;                      // Default constructor
Person p2("Alice", 25);         // Parameterized constructor

p2.display();                   // Alice, 25 years old
p2.setAge(26);
cout << p2.getAge();            // 26`}
                    language="cpp"
                    title="Class Definition"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>

              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Virtual Functions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <VirtualFunctionVisualizer />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Constructor Order</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ConstructorOrderVisualizer />
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Inheritance</CardTitle>
                  <CardDescription>Deriving classes from base classes</CardDescription>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`// ==================== BASE CLASS ====================
class Animal {
protected:                      // Accessible in derived classes
    string name;
    
public:
    Animal(string n) : name(n) {}
    
    // Virtual function - can be overridden
    virtual void speak() {
        cout << name << " makes a sound" << endl;
    }
    
    // Pure virtual - must be overridden (abstract class)
    virtual void move() = 0;
    
    // Virtual destructor - IMPORTANT!
    virtual ~Animal() {}
};

// ==================== DERIVED CLASS ====================
class Dog : public Animal {
private:
    string breed;
    
public:
    Dog(string n, string b) : Animal(n), breed(b) {}
    
    void speak() override {     // override keyword (C++11)
        cout << name << " says Woof!" << endl;
    }
    
    void move() override {
        cout << name << " runs" << endl;
    }
    
    void fetch() {              // New method
        cout << name << " fetches the ball" << endl;
    }
};

class Cat : public Animal {
public:
    Cat(string n) : Animal(n) {}
    
    void speak() override {
        cout << name << " says Meow!" << endl;
    }
    
    void move() override {
        cout << name << " prowls" << endl;
    }
};

// ==================== POLYMORPHISM ====================
vector<unique_ptr<Animal>> animals;
animals.push_back(make_unique<Dog>("Buddy", "Golden"));
animals.push_back(make_unique<Cat>("Whiskers"));

for (auto& animal : animals) {
    animal->speak();            // Calls correct override
}
// Buddy says Woof!
// Whiskers says Meow!

// ==================== ACCESS SPECIFIERS ====================
// public:    Accessible anywhere
// protected: Accessible in class and derived classes
// private:   Only accessible in class

// ==================== MULTIPLE INHERITANCE ====================
class Flyable {
public:
    virtual void fly() { cout << "Flying" << endl; }
};

class Swimmable {
public:
    virtual void swim() { cout << "Swimming" << endl; }
};

class Duck : public Animal, public Flyable, public Swimmable {
public:
    Duck(string n) : Animal(n) {}
    void speak() override { cout << "Quack!" << endl; }
    void move() override { swim(); }
};`}
                    language="cpp"
                    title="Inheritance"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Operator Overloading</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`class Vector {
public:
    double x, y;
    
    Vector(double x = 0, double y = 0) : x(x), y(y) {}
    
    // Addition
    Vector operator+(const Vector& other) const {
        return Vector(x + other.x, y + other.y);
    }
    
    // Subtraction
    Vector operator-(const Vector& other) const {
        return Vector(x - other.x, y - other.y);
    }
    
    // Scalar multiplication
    Vector operator*(double s) const {
        return Vector(x * s, y * s);
    }
    
    // Compound assignment
    Vector& operator+=(const Vector& other) {
        x += other.x;
        y += other.y;
        return *this;
    }
    
    // Comparison
    bool operator==(const Vector& other) const {
        return x == other.x && y == other.y;
    }
    
    // Subscript
    double& operator[](int i) {
        return (i == 0) ? x : y;
    }
    
    // Output stream
    friend ostream& operator<<(ostream& os, const Vector& v) {
        return os << "(" << v.x << ", " << v.y << ")";
    }
};

// Usage
Vector v1(1, 2), v2(3, 4);
Vector v3 = v1 + v2;            // (4, 6)
Vector v4 = v1 * 2;             // (2, 4)
v1 += v2;
bool eq = (v1 == v2);
cout << v3;                     // (4, 6)`}
                    language="cpp"
                    title="Operator Overloading"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= TEMPLATES TAB ============= */}
            <TabsContent value="templates" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Template Basics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <TemplateVisualizer />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Template Info</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="p-4 bg-muted rounded-lg space-y-2 text-sm">
                      <p><strong>Compile-time:</strong> Templates are expanded at compile time</p>
                      <p><strong>Type-safe:</strong> Each type creates separate code</p>
                      <p><strong>Zero overhead:</strong> No runtime cost</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Function Templates</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`// ==================== BASIC TEMPLATE ====================
template<typename T>
T maximum(T a, T b) {
    return (a > b) ? a : b;
}

maximum(3, 5);                  // int: 5
maximum(3.14, 2.71);            // double: 3.14

// Explicit instantiation
maximum<double>(3, 5.5);

// ==================== MULTIPLE TYPES ====================
template<typename T, typename U>
auto add(T a, U b) {
    return a + b;
}

add(3, 4.5);                    // Returns double: 7.5

// ==================== NON-TYPE PARAMETER ====================
template<typename T, int Size>
class Array {
    T data[Size];
public:
    int size() { return Size; }
};

Array<int, 10> arr;

// ==================== SPECIALIZATION ====================
template<>
string maximum<string>(string a, string b) {
    return (a.length() > b.length()) ? a : b;
}

// ==================== VARIADIC (C++11) ====================
template<typename... Args>
auto sum(Args... args) {
    return (args + ...);        // Fold expression (C++17)
}

sum(1, 2, 3, 4, 5);             // 15

template<typename... Args>
void print(Args... args) {
    (cout << ... << args) << endl;
}

print(1, " + ", 2, " = ", 3);   // 1 + 2 = 3`}
                    language="cpp"
                    title="Function Templates"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Class Templates</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`template<typename T>
class Container {
private:
    T* data;
    size_t size_;
    size_t capacity_;
    
public:
    Container() : data(nullptr), size_(0), capacity_(0) {}
    
    ~Container() { delete[] data; }
    
    void push_back(const T& value) {
        if (size_ >= capacity_) {
            reserve(capacity_ == 0 ? 1 : capacity_ * 2);
        }
        data[size_++] = value;
    }
    
    void reserve(size_t newCap) {
        T* newData = new T[newCap];
        for (size_t i = 0; i < size_; i++) {
            newData[i] = move(data[i]);
        }
        delete[] data;
        data = newData;
        capacity_ = newCap;
    }
    
    T& operator[](size_t i) { return data[i]; }
    size_t size() { return size_; }
    bool empty() { return size_ == 0; }
    
    T* begin() { return data; }
    T* end() { return data + size_; }
};

// Usage
Container<int> nums;
nums.push_back(10);
nums.push_back(20);
for (int x : nums) { cout << x << " "; }

// Default template argument
template<typename T = int>
class Value {
    T val;
public:
    Value(T v) : val(v) {}
    T get() { return val; }
};

Value<> v1(42);                 // int
Value<double> v2(3.14);         // double`}
                    language="cpp"
                    title="Class Templates"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= STL TAB ============= */}
            <TabsContent value="stl" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>STL Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <STLContainerVisualizer />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>std::vector</CardTitle>
                  <CardDescription>Dynamic array with all methods</CardDescription>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`#include <vector>
using namespace std;

// ==================== CREATION ====================
vector<int> v1;                         // Empty
vector<int> v2(5);                      // 5 elements, all 0
vector<int> v3(5, 10);                  // 5 elements, all 10
vector<int> v4 = {1, 2, 3, 4, 5};       // Init list
vector<int> v5(v4);                     // Copy

// ==================== ACCESS ====================
v4[0];                         // 1 - no bounds check
v4.at(0);                      // 1 - with bounds check
v4.front();                    // 1 - first element
v4.back();                     // 5 - last element
v4.data();                     // Pointer to array

// ==================== SIZE ====================
v4.size();                     // 5
v4.empty();                    // false
v4.capacity();                 // Allocated space
v4.resize(10);                 // Resize to 10
v4.reserve(100);               // Pre-allocate

// ==================== MODIFY ====================
v4.push_back(6);               // Add to end
v4.pop_back();                 // Remove from end
v4.insert(v4.begin(), 0);      // Insert at beginning
v4.insert(v4.begin() + 2, 10); // Insert at position 2
v4.erase(v4.begin());          // Remove first
v4.erase(v4.begin(), v4.begin() + 2);  // Remove range
v4.clear();                    // Remove all
v4.assign(5, 0);               // Replace with 5 zeros

// ==================== EMPLACE ====================
v4.emplace_back(42);           // Construct at end
v4.emplace(v4.begin(), 0);     // Construct at position

// ==================== ITERATE ====================
for (int x : v4) { }
for (auto it = v4.begin(); it != v4.end(); ++it) { }
for (auto& x : v4) { x *= 2; }  // Modify elements

// ==================== ALGORITHMS ====================
sort(v4.begin(), v4.end());    // Sort ascending
sort(v4.begin(), v4.end(), greater<int>());  // Descending
reverse(v4.begin(), v4.end()); // Reverse
auto it = find(v4.begin(), v4.end(), 3);  // Find
int cnt = count(v4.begin(), v4.end(), 3); // Count`}
                    language="cpp"
                    title="vector Methods"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>std::map & std::set</CardTitle>
                  <CardDescription>Associative containers</CardDescription>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`// ==================== std::map ====================
#include <map>

map<string, int> ages;

// Insert
ages["Alice"] = 25;                    // Insert or update
ages.insert({"Bob", 30});              // Insert only
ages.emplace("Charlie", 35);           // Construct in place

// Access
int a = ages["Alice"];                 // 25 (creates if missing!)
int b = ages.at("Bob");                // 30 (throws if missing)

// Find
auto it = ages.find("Alice");          // O(log n)
if (it != ages.end()) {
    cout << it->first << ": " << it->second;
}

// Check exists
bool exists = ages.count("Alice");     // 0 or 1
bool exists2 = ages.contains("Alice"); // C++20

// Size
ages.size();                           // Number of elements
ages.empty();                          // Is empty?

// Erase
ages.erase("Alice");                   // By key
ages.erase(ages.begin());              // By iterator
ages.clear();                          // Remove all

// Iterate
for (auto& [name, age] : ages) {       // C++17
    cout << name << ": " << age << endl;
}

// ==================== std::set ====================
#include <set>

set<int> s = {5, 3, 1, 4, 2};

// Insert
s.insert(6);                           // O(log n)

// Find
auto it = s.find(3);

// Erase
s.erase(3);                            // By value
s.erase(s.begin());                    // By iterator

// Iterate (sorted order!)
for (int x : s) { cout << x << " "; }  // 1 2 4 5 6

// ==================== unordered_map/set ====================
// O(1) average, no ordering guaranteed
unordered_map<string, int> um;
unordered_set<int> us;`}
                    language="cpp"
                    title="map and set"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Other Containers</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`// ==================== std::list ====================
#include <list>

list<int> lst = {1, 2, 3};

lst.push_front(0);             // Add to front
lst.push_back(4);              // Add to back
lst.pop_front();               // Remove front
lst.pop_back();                // Remove back
lst.insert(lst.begin(), 10);   // Insert before position
lst.erase(lst.begin());        // Remove at position
lst.remove(3);                 // Remove all 3s
lst.sort();                    // Sort O(n log n)
lst.reverse();                 // Reverse
lst.unique();                  // Remove consecutive duplicates

// ==================== std::deque ====================
#include <deque>

deque<int> dq = {1, 2, 3};

dq.push_front(0);              // Add to front
dq.push_back(4);               // Add to back
dq.pop_front();                // Remove front
dq.pop_back();                 // Remove back
dq[0];                         // Access
dq.at(0);                      // Bounds-checked access

// ==================== std::stack (LIFO) ====================
#include <stack>

stack<int> s;
s.push(1);                     // Push onto stack
s.push(2);
s.top();                       // 2 - peek
s.pop();                       // Remove top
s.size();                      // Size
s.empty();                     // Is empty?

// ==================== std::queue (FIFO) ====================
#include <queue>

queue<int> q;
q.push(1);                     // Add to back
q.push(2);
q.front();                     // 1 - front element
q.back();                      // 2 - back element
q.pop();                       // Remove front

// ==================== std::priority_queue ====================
#include <queue>

priority_queue<int> pq;        // Max heap
pq.push(3);
pq.push(1);
pq.push(4);
pq.top();                      // 4 (largest)

// Min heap
priority_queue<int, vector<int>, greater<int>> minPQ;
minPQ.push(3);
minPQ.top();                   // 1 (smallest)`}
                    language="cpp"
                    title="Other Containers"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>STL Algorithms</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`#include <algorithm>
#include <numeric>

vector<int> v = {3, 1, 4, 1, 5, 9, 2, 6};

// ==================== SORTING ====================
sort(v.begin(), v.end());              // Ascending
sort(v.begin(), v.end(), greater<int>()); // Descending
stable_sort(v.begin(), v.end());       // Stable sort
partial_sort(v.begin(), v.begin()+3, v.end()); // First 3 sorted

// ==================== SEARCHING ====================
bool found = binary_search(v.begin(), v.end(), 5);
auto lb = lower_bound(v.begin(), v.end(), 5); // First >= 5
auto ub = upper_bound(v.begin(), v.end(), 5); // First > 5
auto it = find(v.begin(), v.end(), 5);  // Linear search
auto it2 = find_if(v.begin(), v.end(), [](int x){ return x > 5; });

// ==================== COUNTING ====================
int cnt = count(v.begin(), v.end(), 5);
int cnt2 = count_if(v.begin(), v.end(), [](int x){ return x % 2 == 0; });
bool any = any_of(v.begin(), v.end(), [](int x){ return x > 10; });
bool all = all_of(v.begin(), v.end(), [](int x){ return x > 0; });
bool none = none_of(v.begin(), v.end(), [](int x){ return x < 0; });

// ==================== MODIFYIFYING ====================
reverse(v.begin(), v.end());           // Reverse
rotate(v.begin(), v.begin()+2, v.end()); // Rotate
fill(v.begin(), v.end(), 0);           // Fill with 0
replace(v.begin(), v.end(), 5, 0);     // Replace 5 with 0
v.erase(remove(v.begin(), v.end(), 5), v.end()); // Remove all 5s
v.erase(unique(v.begin(), v.end()), v.end()); // Remove duplicates

// ==================== AGGREGATES ====================
int s = accumulate(v.begin(), v.end(), 0);  // Sum
auto [minIt, maxIt] = minmax_element(v.begin(), v.end());

// ==================== COPY/TRANSFORM ====================
vector<int> v2(v.size());
copy(v.begin(), v.end(), v2.begin());
transform(v.begin(), v.end(), v2.begin(), [](int x){ return x * 2; });`}
                    language="cpp"
                    title="STL Algorithms"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= SORTING TAB ============= */}
            <TabsContent value="sorting" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Sorting Algorithms</CardTitle>
                  <CardDescription>Common sorting algorithms with implementations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto mb-4">
                    <table className="w-full text-sm border">
                      <thead className="bg-muted">
                        <tr>
                          <th className="text-left p-2 border">Algorithm</th>
                          <th className="text-left p-2 border">Best</th>
                          <th className="text-left p-2 border">Average</th>
                          <th className="text-left p-2 border">Worst</th>
                          <th className="text-left p-2 border">Space</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border"><td className="p-2 border">Bubble Sort</td><td className="p-2 border">O(n)</td><td className="p-2 border">O(n²)</td><td className="p-2 border">O(n²)</td><td className="p-2 border">O(1)</td></tr>
                        <tr className="border"><td className="p-2 border">Selection Sort</td><td className="p-2 border">O(n²)</td><td className="p-2 border">O(n²)</td><td className="p-2 border">O(n²)</td><td className="p-2 border">O(1)</td></tr>
                        <tr className="border"><td className="p-2 border">Insertion Sort</td><td className="p-2 border">O(n)</td><td className="p-2 border">O(n²)</td><td className="p-2 border">O(n²)</td><td className="p-2 border">O(1)</td></tr>
                        <tr className="border"><td className="p-2 border">Merge Sort</td><td className="p-2 border">O(n log n)</td><td className="p-2 border">O(n log n)</td><td className="p-2 border">O(n log n)</td><td className="p-2 border">O(n)</td></tr>
                        <tr className="border"><td className="p-2 border">Quick Sort</td><td className="p-2 border">O(n log n)</td><td className="p-2 border">O(n log n)</td><td className="p-2 border">O(n²)</td><td className="p-2 border">O(log n)</td></tr>
                        <tr className="border"><td className="p-2 border">Heap Sort</td><td className="p-2 border">O(n log n)</td><td className="p-2 border">O(n log n)</td><td className="p-2 border">O(n log n)</td><td className="p-2 border">O(1)</td></tr>
                      </tbody>
                    </table>
                  </div>

                  <CodeBlock
                    code={`// ==================== BUBBLE SORT ====================
// Compare adjacent elements, swap if wrong order
// Time: O(n²), Space: O(1)
void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n-1; i++) {
        bool swapped = false;
        for (int j = 0; j < n-i-1; j++) {
            if (arr[j] > arr[j+1]) {
                swap(arr[j], arr[j+1]);
                swapped = true;
            }
        }
        if (!swapped) break;     // Already sorted
    }
}

// ==================== SELECTION SORT ====================
// Find minimum, place at beginning
// Time: O(n²), Space: O(1)
void selectionSort(int arr[], int n) {
    for (int i = 0; i < n-1; i++) {
        int minIdx = i;
        for (int j = i+1; j < n; j++) {
            if (arr[j] < arr[minIdx]) minIdx = j;
        }
        swap(arr[i], arr[minIdx]);
    }
}

// ==================== INSERTION SORT ====================
// Insert each element in correct position
// Time: O(n²), Space: O(1), Best for nearly sorted
void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j+1] = arr[j];
            j--;
        }
        arr[j+1] = key;
    }
}

// ==================== MERGE SORT ====================
// Divide and conquer, merge sorted halves
// Time: O(n log n), Space: O(n)
void merge(int arr[], int left, int mid, int right) {
    int n1 = mid - left + 1, n2 = right - mid;
    int* L = new int[n1], *R = new int[n2];
    
    for (int i = 0; i < n1; i++) L[i] = arr[left + i];
    for (int j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];
    
    int i = 0, j = 0, k = left;
    while (i < n1 && j < n2)
        arr[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];
    
    delete[] L; delete[] R;
}

void mergeSort(int arr[], int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);
        mergeSort(arr, mid+1, right);
        merge(arr, left, mid, right);
    }
}

// ==================== QUICK SORT ====================
// Partition around pivot, recurse
// Time: O(n log n) avg, Space: O(log n)
int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot)
            swap(arr[++i], arr[j]);
    }
    swap(arr[i+1], arr[high]);
    return i + 1;
}

void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi-1);
        quickSort(arr, pi+1, high);
    }
}

// ==================== USING STL ====================
vector<int> v = {3, 1, 4, 1, 5, 9, 2, 6};
sort(v.begin(), v.end());               // Quick sort variant
sort(v.begin(), v.end(), greater<int>()); // Descending`}
                    language="cpp"
                    title="Sorting Algorithms"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= SEARCHING TAB ============= */}
            <TabsContent value="searching" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Searching Algorithms</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`// ==================== LINEAR SEARCH ====================
// Scan all elements
// Time: O(n), Space: O(1)
int linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) return i;
    }
    return -1;                      // Not found
}

// ==================== BINARY SEARCH ====================
// Requires sorted array
// Time: O(log n), Space: O(1)
int binarySearch(int arr[], int n, int target) {
    int left = 0, right = n - 1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    
    return -1;                      // Not found
}

// Recursive version
int binarySearch(int arr[], int left, int right, int target) {
    if (left > right) return -1;
    
    int mid = left + (right - left) / 2;
    
    if (arr[mid] == target) return mid;
    if (arr[mid] < target) return binarySearch(arr, mid+1, right, target);
    return binarySearch(arr, left, mid-1, target);
}

// ==================== LOWER/UPPER BOUND ====================
// First element >= target
int lowerBound(int arr[], int n, int target) {
    int left = 0, right = n;
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] < target) left = mid + 1;
        else right = mid;
    }
    return left;
}

// First element > target
int upperBound(int arr[], int n, int target) {
    int left = 0, right = n;
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] <= target) left = mid + 1;
        else right = mid;
    }
    return left;
}

// Count occurrences in sorted array
int countOccur(int arr[], int n, int target) {
    return upperBound(arr, n, target) - lowerBound(arr, n, target);
}

// ==================== STL SEARCH ====================
vector<int> v = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};

// Linear search
auto it = find(v.begin(), v.end(), 5);

// Binary search (returns bool)
bool found = binary_search(v.begin(), v.end(), 5);

// Lower/upper bound
auto lb = lower_bound(v.begin(), v.end(), 5);
auto ub = upper_bound(v.begin(), v.end(), 5);

// Equal range
auto range = equal_range(v.begin(), v.end(), 5);
int count = distance(range.first, range.second);`}
                    language="cpp"
                    title="Searching Algorithms"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Two Pointer & Sliding Window</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`// ==================== TWO POINTER ====================

// Find pair with sum in sorted array
bool findPair(int arr[], int n, int target) {
    int left = 0, right = n - 1;
    while (left < right) {
        int sum = arr[left] + arr[right];
        if (sum == target) return true;
        if (sum < target) left++;
        else right--;
    }
    return false;
}

// Check palindrome
bool isPalindrome(string s) {
    int left = 0, right = s.length() - 1;
    while (left < right) {
        if (s[left] != s[right]) return false;
        left++; right--;
    }
    return true;
}

// Remove duplicates from sorted array
int removeDuplicates(vector<int>& nums) {
    int j = 0;
    for (int i = 1; i < nums.size(); i++) {
        if (nums[i] != nums[j])
            nums[++j] = nums[i];
    }
    return j + 1;
}

// ==================== SLIDING WINDOW ====================

// Max sum subarray of size k
int maxSumSubarray(vector<int>& arr, int k) {
    int maxSum = 0, windowSum = 0;
    
    // First window
    for (int i = 0; i < k; i++)
        windowSum += arr[i];
    maxSum = windowSum;
    
    // Slide window
    for (int i = k; i < arr.size(); i++) {
        windowSum += arr[i] - arr[i-k];
        maxSum = max(maxSum, windowSum);
    }
    
    return maxSum;
}

// Smallest subarray with sum >= target
int smallestSubarray(vector<int>& arr, int target) {
    int minLen = arr.size() + 1;
    int windowSum = 0, start = 0;
    
    for (int end = 0; end < arr.size(); end++) {
        windowSum += arr[end];
        
        while (windowSum >= target) {
            minLen = min(minLen, end - start + 1);
            windowSum -= arr[start++];
        }
    }
    
    return minLen == arr.size() + 1 ? 0 : minLen;
}`}
                    language="cpp"
                    title="Two Pointer & Sliding Window"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= MODERN C++ TAB ============= */}
            <TabsContent value="modern" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Move Semantics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <MoveSemanticsVisualizer />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Lambda Expressions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <LambdaVisualizer />
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Modern C++ Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`// ==================== C++11 ====================

// auto keyword
auto x = 42;                    // int
auto d = 3.14;                  // double

// Range-based for
int arr[] = {1, 2, 3, 4, 5};
for (int x : arr) { }
for (const auto& x : arr) { }

// nullptr
int* p = nullptr;               // Type-safe null

// Initializer lists
vector<int> v = {1, 2, 3, 4, 5};
map<string, int> m = {{"a", 1}, {"b", 2}};

// override/final keywords
class Derived : public Base {
    void foo() override;         // Ensures virtual exists
};

class Final final { };           // Cannot inherit

// constexpr
constexpr int square(int x) { return x * x; }
constexpr int result = square(5);  // Compile-time

// ==================== C++14 ====================

// Return type deduction
auto add(int a, int b) { return a + b; }

// Generic lambdas
auto add = [](auto a, auto b) { return a + b; };

// Binary literals
int mask = 0b11110000;

// Digit separators
int million = 1'000'000;

// ==================== C++17 ====================

// Structured bindings
pair<int, string> p = {42, "answer"};
auto [num, str] = p;

map<string, int> m = {{"a", 1}};
for (const auto& [key, value] : m) { }

// std::optional
#include <optional>
optional<int> find(int key) {
    if (found) return value;
    return nullopt;
}
auto result = find(5);
if (result) cout << *result;

// if with initializer
if (auto it = m.find(key); it != m.end()) {
    cout << it->second;
}

// std::variant
#include <variant>
variant<int, string, double> v;
v = 42;
v = "hello";
holds_alternative<int>(v);      // Check type

// ==================== C++20 ====================

// Concepts
template<integral T>
T add(T a, T b) { return a + b; }

// Ranges
#include <ranges>
vector<int> v = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
auto result = v 
    | views::filter([](int x) { return x % 2 == 0; })
    | views::transform([](int x) { return x * x; });
// result: 4, 16, 36, 64, 100

// Three-way comparison
auto cmp = a <=> b;
if (is_lt(cmp)) { /* a < b */ }

// std::format
#include <format>
string s = format("Hello, {}!", name);`}
                    language="cpp"
                    title="Modern C++ Features"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ============= ADVANCED TAB ============= */}
            <TabsContent value="advanced" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Namespaces</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <NamespaceVisualizer />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Iterators</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <IteratorVisualizer />
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Exception Handling</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`#include <stdexcept>

// ==================== BASIC EXCEPTION ====================

double divide(double a, double b) {
    if (b == 0)
        throw runtime_error("Division by zero!");
    return a / b;
}

try {
    double result = divide(10, 0);
}
catch (const runtime_error& e) {
    cerr << "Error: " << e.what() << endl;
}
catch (const exception& e) {
    cerr << "Generic: " << e.what() << endl;
}
catch (...) {
    cerr << "Unknown error" << endl;
}

// ==================== STANDARD EXCEPTIONS ====================
// runtime_error    - Runtime errors
// logic_error      - Programming errors
// out_of_range     - Invalid index
// invalid_argument - Bad argument
// bad_alloc        - Memory allocation failed

// ==================== CUSTOM EXCEPTION ====================
class MyException : public exception {
    string message;
public:
    MyException(const string& msg) : message(msg) {}
    const char* what() const noexcept override {
        return message.c_str();
    }
};

// ==================== NOEXCEPT ====================
void safeFunction() noexcept {     // Won't throw
}

template<typename T>
void swap(T& a, T& b) noexcept(noexcept(a.swap(b))) {
    a.swap(b);
}`}
                    language="cpp"
                    title="Exception Handling"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Multithreading</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`#include <thread>
#include <mutex>
#include <atomic>
#include <future>

// ==================== BASIC THREAD ====================
void task(int id) {
    cout << "Thread " << id << endl;
}

thread t1(task, 1);
thread t2(task, 2);
t1.join();
t2.join();

// Lambda thread
thread t3([]() { cout << "Lambda thread" << endl; });
t3.join();

// ==================== MUTEX ====================
mutex mtx;
int counter = 0;

void increment() {
    lock_guard<mutex> lock(mtx);   // Auto lock/unlock
    counter++;
}

// ==================== ATOMIC ====================
atomic<int> atomicCounter(0);

void atomicIncrement() {
    atomicCounter++;               // Thread-safe
}

// ==================== FUTURE/PROMISE ====================
// Async - Run function in background
future<int> f = async(launch::async, []() {
    this_thread::sleep_for(chrono::seconds(1));
    return 42;
});
int result = f.get();              // Blocks until ready

// ==================== CONDITION VARIABLE ====================
condition_variable cv;
mutex cvMtx;
bool ready = false;

void waitForSignal() {
    unique_lock<mutex> lock(cvMtx);
    cv.wait(lock, []{ return ready; });
}

void sendSignal() {
    {
        lock_guard<mutex> lock(cvMtx);
        ready = true;
    }
    cv.notify_one();
}

// ==================== UTILITY ====================
unsigned int n = thread::hardware_concurrency();  // CPU cores
this_thread::sleep_for(chrono::seconds(1));
this_thread::yield();`}
                    language="cpp"
                    title="Multithreading"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>File I/O</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`#include <fstream>
#include <filesystem>

// ==================== WRITE FILE ====================
ofstream outFile("output.txt");
outFile << "Hello, File!" << endl;
outFile.close();

// Append mode
ofstream logFile("log.txt", ios::app);
logFile << "New entry" << endl;

// ==================== READ FILE ====================
ifstream inFile("input.txt");
string line;
while (getline(inFile, line)) {
    cout << line << endl;
}

// Read entire file
ifstream file("data.txt");
stringstream buffer;
buffer << file.rdbuf();
string contents = buffer.str();

// ==================== BINARY FILE ====================
int nums[] = {1, 2, 3, 4, 5};
ofstream binOut("data.bin", ios::binary);
binOut.write(reinterpret_cast<char*>(nums), sizeof(nums));

ifstream binIn("data.bin", ios::binary);
int readNums[5];
binIn.read(reinterpret_cast<char*>(readNums), sizeof(readNums));

// ==================== FILE POSITION ====================
ifstream f("data.txt");
f.seekg(0, ios::end);           // Go to end
streampos size = f.tellg();     // Get position
f.seekg(0, ios::beg);           // Go to beginning

// ==================== FILESYSTEM (C++17) ====================
namespace fs = filesystem;

bool exists = fs::exists("file.txt");
uintmax_t size = fs::file_size("file.txt");
fs::create_directory("new_dir");
fs::create_directories("path/to/dir");

// List directory
for (const auto& entry : fs::directory_iterator(".")) {
    cout << entry.path() << endl;
}

// Copy/Move/Delete
fs::copy("src.txt", "dst.txt");
fs::rename("old.txt", "new.txt");
fs::remove("file.txt");
fs::remove_all("directory");`}
                    language="cpp"
                    title="File I/O"
                    showByDefault={true}
                  />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <footer className="py-8 px-4 border-t border-border">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>TechViz - C++ Programming Guide</p>
        </div>
      </footer>
    </div>
  )
}
