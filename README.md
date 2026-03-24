# TechViz - Interactive Technology Learning Platform

![TechViz Banner](public/techviz-logo.png)

## Overview

TechViz is an interactive learning platform designed to help developers master technical concepts through visual explanations, code examples, and hands-on visualizations. The platform covers a wide range of topics from Data Structures & Algorithms to modern AI technologies.

## Features

- **Interactive Visualizations**: 2D and 3D animated visualizations that run automatically
- **Comprehensive Coverage**: 9 major technology sections with 60+ visualizations
- **Code Examples**: Syntax-highlighted code snippets with copy functionality
- **Dark/Light Mode**: Toggle between themes for comfortable viewing
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Self-paced Learning**: Each concept includes definition, example, code, and visual explanation

## Topics Covered

### 1. Data Structures & Algorithms (DSA)
- **Sorting Algorithms**: Bubble, Selection, Insertion, Merge, Quick Sort
- **Searching**: Binary Search, Linear Search, Two Pointer, Sliding Window
- **Data Structures**: Arrays, Linked Lists, Stacks, Queues, Trees, Graphs, Hash Tables
- **Advanced**: Dijkstra's Algorithm, Topological Sort, BST Operations, Heap

### 2. C++ Programming
- **Basics**: Variables, Data Types, Control Flow, Functions
- **Memory Management**: Pointers, Dynamic Memory, Smart Pointers, RAII
- **OOP**: Classes, Inheritance, Polymorphism, Encapsulation, Virtual Functions
- **Templates**: Function Templates, Class Templates, SFINAE, C++20 Concepts
- **STL**: Containers, Iterators, Algorithms
- **Modern C++**: Move Semantics, Lambdas, constexpr, C++11/14/17/20 Features
- **Advanced**: Multithreading, Exception Handling, File I/O

### 3. SQL & Databases
- SQL Joins (Inner, Left, Right, Full Outer)
- CRUD Operations
- Database Normalization
- Indexing Strategies

### 4. Programming Concepts
- Object-Oriented Programming Principles
- Design Patterns (Singleton, Factory, Observer, etc.)
- SOLID Principles
- Functional Programming Concepts

### 5. Machine Learning
- Linear Regression
- Decision Trees
- Clustering Algorithms (K-Means)
- Support Vector Machines (SVM)
- Model Evaluation Metrics

### 6. Deep Learning
- Neural Network Architecture
- Activation Functions
- Convolutional Neural Networks (CNN)
- Recurrent Neural Networks (RNN)
- Backpropagation Visualization

### 7. NLP (Natural Language Processing)
- Text Preprocessing
- Word Embeddings
- Transformer Architecture
- Tokenization
- Language Models

### 8. AI & LangChain
- RAG (Retrieval Augmented Generation)
- LLM Integration
- LangChain Components
- Prompt Engineering

### 9. N8N & Automation
- Workflow Triggers
- Node Types
- Action Configuration
- Integration Patterns

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, or bun package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/techviz.git
cd techviz

# Install dependencies
npm install
# or
bun install

# Run development server
npm run dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/techviz)

### Other Platforms

The project can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## Project Structure

```
techviz/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx           # Home page
│   │   ├── dsa/               # DSA section
│   │   ├── cpp/               # C++ section
│   │   ├── sql/               # SQL section
│   │   ├── programming/       # Programming concepts
│   │   ├── ml/                # Machine Learning
│   │   ├── dl/                # Deep Learning
│   │   ├── nlp/               # NLP section
│   │   ├── ai/                # AI & LangChain
│   │   └── n8n/               # N8N Automation
│   ├── components/
│   │   ├── ui/                # shadcn/ui components
│   │   └── visualizations/    # Interactive visualizations
│   ├── hooks/                 # Custom React hooks
│   └── lib/                   # Utility functions
├── public/                    # Static assets
├── package.json
└── README.md
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
- [Lucide](https://lucide.dev/) for icons
- [Vercel](https://vercel.com) for hosting platform

---

Made with love for the developer community
