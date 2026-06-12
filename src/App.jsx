import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, Trash2, User, Plus, Check, 
  ArrowUpRight, MessageSquare, History, X, Cpu, ChevronRight, Flame, HelpCircle, Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COMPREHENSIVE_QUESTIONS_CORPUS } from './questionsCorpus';

// Stopwords set for natural language preprocessing
const STOP_WORDS = new Set([
  "i", "me", "my", "myself", "we", "our", "ours", "ourselves", "you", "your", "yours", 
  "yourself", "yourselves", "he", "him", "his", "himself", "she", "her", "hers", 
  "herself", "it", "its", "itself", "they", "them", "their", "theirs", "themselves", 
  "what", "which", "who", "whom", "this", "that", "these", "those", "am", "is", "are", 
  "was", "were", "be", "been", "being", "have", "has", "had", "having", "do", "does", 
  "did", "doing", "a", "an", "the", "and", "but", "if", "or", "because", "as", "until", 
  "while", "of", "at", "by", "for", "with", "about", "against", "between", "into", 
  "through", "during", "before", "after", "above", "below", "to", "from", "up", "down", 
  "in", "out", "on", "off", "over", "under", "again", "further", "then", "once", "here", 
  "there", "all", "any", "both", "each", "few", "more", "most", "other", "some", "such"
]);

// Simulated Java-style Porter Stemmer for standard lexical parsing and morphological reduction
function stemWord(word) {
  if (!word || word.length <= 2) return word;
  let s = word.toLowerCase().trim();
  if (s.endsWith("sses")) s = s.substring(0, s.length - 2);
  else if (s.endsWith("ies")) s = s.substring(0, s.length - 2) + "i";
  else if (s.endsWith("ss")) {}
  else if (s.endsWith("s") && !s.endsWith("us") && !s.endsWith("as") && !s.endsWith("is")) s = s.substring(0, s.length - 1);
  
  if (s.endsWith("eed")) s = s.substring(0, s.length - 1);
  else if (s.endsWith("ing")) s = s.substring(0, s.length - 3);
  else if (s.endsWith("ed")) s = s.substring(0, s.length - 2);
  
  if (s.endsWith("at") || s.endsWith("bl") || s.endsWith("iz")) s += "e";
  return s;
}

// Initial knowledge corpus dedicated to Java, machine learning, and clean algorithmic answering rules
const INITIAL_KNOWLEDGE_CORPUS = [
  {
    id: "java_lang",
    category: "Java Language & JVM",
    patterns: ["java", "jvm", "jre", "jdk", "bytecode", "oop", "class", "garbage collector", "polymorphism", "compile", "javac"],
    response: `**Java** is a powerful, concurrent, class-based, and object-oriented programming language designed to have minimal dependencies. It operates on the historic paradigm: **"Write Once, Run Anywhere" (WORA)**—meaning compiled Java code executes seamlessly on any system hosting a Java Virtual Machine (JVM).

### ☕ The Core Pillars of Java Architecture:
1. **The Java Virtual Machine (JVM)**: Instead of compiling raw source directly to native machine assembly, the Java Compiler (\`javac\`) pre-translates your code into intermediate **Bytecode** (\`.class\` files). The JVM then interprets or compiles (via Just-In-Time dynamic compilers) this virtual assembly into native host processor instructions.
2. **Object-Oriented Integrity (OOP)**: Everything in Java revolves around Classes and Objects, adhering strictly to Abstraction, Encapsulation, Inheritance, and runtime Polymorphism.
3. **Memory Control & GC**: Developers do not manually free heap allocation. The background JVM **Garbage Collector** detects unreferenced pointers and frees system resources automatically.

Here is a classic, syntactically pristine Java blueprint:
\`\`\`java
package org.nlp.studio;

public class JavaNlpMain {
    public static void main(String[] args) {
        System.out.println("JVM NLP Pipeline status: ACTIVE [OK]");
    }
}
\`\`\`

*Ask me questions like "what is GC?" or "how does JVM garbage collection work" to learn more!*`
  },
  {
    id: "web_front",
    category: "Web & Frontend Technologies",
    patterns: [
      "web", "website", "webs", "frontend", "html", "css", "javascript", "js", "react", "reactjs",
      "vue", "angular", "svelte", "nextjs", "vite", "webpack", "css3", "tailwind", "flexbox", "grid", "ssr", "spa", "ssg"
    ],
    response: `### 🌐 Modern Web Systems & Client Renders

Modern web application design operates on modular components, virtual document models, and fast compilation pipelines.

#### 🏛️ Core Web Construction Layers:
1. **Semantic HTML5 & Responsive Styles**: Standard structure elements (\`main\`, \`section\`, \`aside\`) paired with utility-first layouts using **Tailwind CSS**, **Flexbox**, or **CSS Grid** to construct fluid user experiences across viewports.
2. **Dynamic JS/TS Runtime Engines**: High-performance browser compilation engines execute modern ECMAScript/TypeScript structures securely.
3. **Component-Based Architectures (React, Vue, Svelte, Angular)**: Virtual DOMs and reactive state trackers reconcile template changes asynchronously to render continuous, smooth interactive flows.
4. **Build & Bundler Infrastructure (Vite, Webpack, ESBuild)**: Transpile, bundle, and serve static assets incrementally with optimal hot-replacement capabilities.
5. **Modern Delivery Patterns (SSR vs. SPA vs. SSG)**:
   * **Single Page Application (SPA)**: Renders all pages client-side using JavaScript, resulting in fluid application transitions but longer initial page boots.
   * **Server-Side Rendering (SSR / Next.js, Remix)**: Compiles static HTML server-side on every request, improving SEO scores and fast Contentful Paint metrics.
   * **Static Site Generation (SSG)**: Pre-compiles the entire application into physical files at build-time, distributing them globally over secure Content Delivery Networks (CDNs).`
  },
  {
    id: "app_mobile",
    category: "Mobile App Development",
    patterns: [
      "app", "apps", "mobile", "ios", "android", "swift", "swiftui", "kotlin", "jetpack", "compose", "flutter", "react native", "safari", "gradle"
    ],
    response: `### 📱 Mobile Application Engineering Systems

Creating high-performance digital experiences across mobile operating devices falls into three dominant architectural paradigms:

#### 🛠️ Mobile Architecture Typologies:
1. **Native Client Development (iOS & Android)**:
   * **iOS (Apple)**: Crafted using **Swift** or Objective-C, deploying modern UI declarations like **SwiftUI** or traditional constraints-based storyboards. Compiled directly into native ARM processor binaries.
   * **Android (Google)**: Programmed using **Kotlin** or Java, compiled into Dalvik/ART virtual register executables, layouting views dynamically using **Jetpack Compose** or XML structures.
2. **Cross-Platform Compilation (Flutter & Dart)**:
   * **Flutter Engine**: Developed by Google, uses the **Dart** language to compile directly into machine code. It renders every pixel manually using high-performance vector rendering engines (Skia/Impeller), guaranteeing visual congruence on both iOS and Android.
3. **Native Bridge Renders (React Native)**:
   * Launches a secure background JavaScript thread utilizing a communication bridge (or JSI) to request native hardware UI components on demand. Lets team developers build mobile apps with Web-standards knowledge.
4. **Progressive Web Applications (PWA)**:
   * Standard websites outfitted with secure service workers and offline web manifests, allowing immediate app-like icon launchers and cache retrieval without routing through commercial app marketplaces.`
  },
  {
    id: "backend_systems",
    category: "Backend & API Engineering",
    patterns: [
      "backend", "server", "api", "apis", "rest", "restful", "graphql", "websocket", "express", "go", "golang", "fastapi", "spring", "docker", "cloud", "aws", "gcp"
    ],
    response: `### ⚙️ Backend services, API Architectures & Cloud Hosting

Robust backend environments prioritize reliable concurrent connection dispatching, secure request authentication, and highly optimized database querying loops.

#### 📡 API System Variations:
1. **REST (Representational State Transfer)**: Standard stateless endpoints utilizing HTTP verbs (\`GET\`, \`POST\`, \`PUT\`, \`DELETE\`) representing resource routes.
2. **GraphQL**: A query language specification enabling clients to request exactly the data structures they require—minimizing over-fetching network overhead.
3. **WebSockets**: Pure, stateful bi-directional TCP communication sessions enabling live, real-time message broadcasting without constant client-polling.

#### 🗄️ Database Technologies (SQL vs. NoSQL):
* **Relational Systems (SQL / PostgreSQL, MySQL)**: Store structured records in rigid tables. Support ACID-compliant transaction boundaries, secure foreign key references, and robust analytical JOIN procedures.
* **Non-Relational Systems (NoSQL / MongoDB, Redis, Firestore)**: Manage flexible JSON-like documents or in-memory key-value maps. Maximize read/write throughput and horizontal scale limits during peak request trends.

#### 🐳 Containerization & Cloud Deployments:
* **Docker & Containers**: Bundle code runtimes, variables, and dependencies into secure, isolated container files to prevent host-specific environment variance.
* **Orchestration & Serverless Hosting**: Manage scaling distributions using Kubernetes, AWS Lambda, GCP Cloud Run, or secure auto-scaling platforms.`
  },
  {
    id: "ml_nlp",
    category: "Machine Learning & NLP",
    patterns: ["ml", "machine learning", "nlp", "natural language", "token", "stem", "similarity", "tfidf", "vector", "cosine", "opennlp", "corenlp", "intelligence"],
    response: `Natural Language Processing (NLP) and vector machine learning can be implemented in pure, high-performance Java using standard dictionary arrays or corporate toolkits like **Apache OpenNLP**, **Stanford CoreNLP**, or **Deeplearning4j (DL4J)**.

### 📐 Understanding the NLP Processing Pipeline:
1. **Punctuation Cleanups**: The input query string is cleaned of non-alphabetic characters using compiled Java regular expressions (\`text.replaceAll("[^a-zA-Z\\s]", "")\`).
2. **Tokenization**: Splitting continuous sentence text blocks into arrays of discrete keys:
   \`\`\`java
   String[] tokens = cleanText.toLowerCase().split("\\\\s+");
   \`\`\`
3. **Stopword Pruning**: Throwing away high-frequency grammatical glue words (e.g. *"the"*, *"is"*, *"on"*) by filtering tokens against a synchronized \`HashSet<String>\` of pre-loaded stopwords.
4. **Morphological Stemming**: Converting word variations down to base root forms (e.g., *"programming"*, *"programmer"* both mapped to *"program"*) using a Porter Stemmer logic utility.
5. **Bag-of-Words & Similarity Scoring**: Representing input queries as term vector maps and calculating the Cosine metric to isolate the most similar rule in the corpus:
   \`\`\`java
   double cosineScore = dotProduct(A, B) / (magnitude(A) * magnitude(B));
   \`\`\``
  },
  {
    id: "write_assist",
    category: "Professional Writing Drafts",
    patterns: ["write", "draft", "email", "letter", "proposal", "poem", "story", "essay", "paragraph", "creative", "slogan"],
    response: `Here is an elegant, professionally balanced text draft generated from the Java NLP context rules:

---
**Subject:** Dynamic Review: Milestone Deliverables & Modular Integration Verification

Dear Team,

I am writing to share our updated schedule regarding the primary project milestones and systematic review cycles. Over the past week, we successfully configured our modular pipeline components to operate with solid thread safety and predictable memory overhead.

To coordinate our development targets and iron out remaining functional details, let us schedule a brief 15-minute alignment sync on Wednesday. Please review the updated module outlines let me know your availability.

Best regards,
[NLP Principal Engineer]
---

*Key Features: This draft uses polished, direct phrasing and accommodates standard professional constraints. Let me know if you would like me to adjust the tone to casual, formal, or creative!*`
  },
  {
    id: "healthy_cook",
    category: "Cooking & Nutrition Rules",
    patterns: ["cook", "recipe", "dinner", "food", "veggie", "healthy", "meal", "protein", "diet", "lunch", "menu", "vegetary", "dishes", "ingredient"],
    response: `Here is an optimized healthy recipe designed to fuel creative development cycles:

### 🍲 Golden Cumin Spinach & Chickpea Bowl (High-Protein, Vegetarian)

**Required Ingredients (Single Serving):**
* 1 can (400g) organic chickpeas (thoroughly drained)
* 2 large handfuls of raw baby spinach leaves
* 2 cloves garlic (smashed and thinly sliced)
* 1 tbsp extra virgin olive oil
* 1/2 tsp ground cumin, 1/2 tsp turmeric, and a pinch of active red chili flakes
* Juice of 1/2 fresh lemon
* 1-2 tablespoons of Greek yogurt or tahini drizzle

**NLP Engine Sauté Steps:**
1. **Heat Oil**: Add raw olive olive oil to a heavy pan over medium-high heat. Add sliced garlic and cook for about 1 minute until highly aromatic.
2. **Roast Chickpeas**: Pour in the chickpeas. Sprinkle the turmeric, cumin, salt, and red chili flakes. Sauté for 5-6 minutes until chickpeas develop a light crispness.
3. **Fold Greens**: Toss in baby spinach directly. Stir gently until wilted (approximately 1 minute).
4. **Brighten**: Squeeze fresh lemon juice over the mixture. Transfer to a bowl and drizzle with tahini or yogurt.`
  },
  {
    id: "productivity_hacks",
    category: "Brainstorming & Productivity",
    patterns: ["idea", "brainstorm", "bored", "exercise", "habits", "productivity", "focus", "tips", "weekend", "activity", "creative"],
    response: `Here are 4 cognitive methods to structure your daily work schedules for optimal performance:

1. **The 50/10 Focus Bloc**: Isolate yourself from all email/social variables for exactly 50 minutes to write deep code, then step away completely for 10 minutes (walk, grab water). It maintains concentration infinitely better than hours of continuous screen strain.
2. **First-Principles Decomposition**: Break down intricate engineering challenges into absolute, verifiable truths. Reconstruct original solutions from those building blocks rather than copying templates.
3. **The 2-Minute Inbox Triaging Rule**: If an action (e.g. deleting logs, confirming an invitation) takes less than 2 minutes, perform it immediately. Clearing micro-weights relieves massive sub-conscious stress.
4. **Mind Map Radial Branching**: Place a complex problem at the core center of a draft paper, then draw lines to associated sub-issues. This visual representation maps out clean separations of concerns automatically.`
  }
];

// Secondary local high-value knowledge dictionaries
const LOCAL_KNOWLEDGE_BASE = [
  {
    keywords: ["python", "numpy", "pandas", "pytorch", "tensorflow", "django", "flask"],
    title: "Python Programming & Advanced Machine Learning",
    response: `### 🐍 Python Programming & Advanced ML Frameworks
**Python** is an interpreted, high-level, general-purpose programming language widely recognized as the primary framework of modern artificial intelligence and neural computing.

#### ⚔️ Core AI & Machine Learning libraries:
* **Numerical Utilities (\`NumPy\`, \`Pandas\`)**: High-performance multi-dimensional array handlers and structural analysis panels.
* **Deep Neural Architectures (\`PyTorch\`, \`TensorFlow\`)**: Accelerated computational graph pipelines that execute mathematical gradients on distributed GPU clusters.
* **Large Language Models (\`HuggingFace\`, \`SpaCy\`)**: Tokenizers and state-of-the-art weights transformers trained on immense human text datasets.

*Python uses robust structural libraries, but Java's secure memory access and thread safety remain dominant in heavy, high-scale corporate enterprise backends.*`
  },
  {
    keywords: ["javascript", "js", "react", "vue", "angular", "vite", "typescript", "ts", "webs", "web", "frontend", "nextjs", "css", "html"],
    title: "Modern Web Systems & Client Renders",
    response: `### 🌐 Web Ecosystem: Fast Frontend Client Renders
Modern web software relies on fast compilation times and structured component state managers:

1. **Vite & ESM Bundling**: Bypasses classic, slow hot bundle reconcilers by utilizing native ES Modules directly in development hosts.
2. **React Fiber Reconciliation**: Employs virtual document nodes, rendering state changes asynchronously via structural priority scheduler rings to provide continuous fluid animation of paint timelines.
3. **TypeScript Integrity**: Guarantees secure, type-safe integrity during compiling, preventing runtime execution exceptions in dynamic application views.`
  },
  {
    keywords: ["app", "apps", "mobile", "ios", "android", "flutter", "swift", "kotlin", "react native"],
    title: "Mobile App Development Systems",
    response: `### 📱 Mobile Technologies & Application Architectures
Mobile software development involves native compilation or synchronized bridge models to deliver smooth high-frequency viewport animations.

* **Native Swift & SwiftUI**: Official SDK pipelines for iOS, utilizing declarative layout builders and automatic system animations.
* **Native Kotlin & Jetpack Compose**: Premier development environment for Android devices, resolving layouts through modular composable functions.
* **Flutter vs React Native**: Cross-platform runtime frameworks compiled either directly to low-level assembly (Flutter) or processed via virtual component bridges (React Native).`
  },
  {
    keywords: ["backend", "server", "databases", "database", "sql", "nosql", "postgres", "mysql", "mongodb", "redis", "docker", "cloud", "api"],
    title: "Backend Core Architectures & Data Storage",
    response: `### ⚙️ Backend Architectures, APIs, Databases & Cloud Systems
A web application's backend manages incoming request traffic, database query operations, and secure resource caching:

1. **API Construction (REST, GraphQL, WebSockets)**: Enable communication bridges via standard HTTP guidelines, flexible search filters, or full bi-directional streams.
2. **Relational Databases (PostgreSQL, SQL)**: Structured tables backing ACID compliance for data safety.
3. **NoSQL Stores (MongoDB, Redis)**: Scalable dynamic schema models for quick key-value object retrieval.
4. **Cloud / Containers (Docker, Kubernetes)**: Encapsulate runtime packages to guarantee deterministic startup limits on cloud nodes.`
  },
  {
    keywords: ["git", "github", "version", "cicd", "ci/cd", "actions", "branch", "commit"],
    title: "Version Control & DevOps Automated pipelines",
    response: `### 🚀 DevOps Pipelines & Collaborative Version Control
Modern software operations rely on automated workflows to build, test, and release production applications:

* **Git & Version Control**: Manage sequential branches, resolve overlapping merges, and rollback package modifications using decentralized repositories.
* **CI/CD Pipelines (GitHub Actions, Jenkins)**: Run automated linter routines, unit test sets, and build files on every commit to block regression bugs.
* **Cloud Infrastructure (Containers & Serverless)**: Facilitate quick, friction-free app deployments behind reverse-proxy layers.`
  },
  {
    keywords: ["history", "ancient", "rome", "egypt", "historical", "war", "century", "america", "world war", "civilization"],
    title: "World History & Administrative Milestones",
    response: `### 🏛️ Historical Timelines & Dynastic Systems
Understanding how global administrative hubs evolved over the centuries:

* **Classical Antiquity**: Civilizations in Rome, Greece, and Egypt pioneered standardized transport grids, complex legal rules, and municipal projects still studied by systems engineers.
* **The Industrial Shift (18th-19th Century)**: Replaced small-scale manual craft workshops with scalable steam-driven manufacturing blocks, fundamentally reorganizing city planning, labor models, and global distribution.
* **The Information Era**: Post-war electronic vacuum and transistor research shifted standard transaction blocks from physical materials to distributed computational networks.`
  },
  {
    keywords: ["science", "physics", "chemistry", "biology", "molecule", "einstein", "gravity", "cell", "quantum"],
    title: "Scientific Principles & Classical Mechanics",
    response: `### 🔬 Scientific Paradigm Structures
Decomposing complex biological, chemical, or physics entities using empirical methods:

* **General Relativity**: Einstein proved gravity is not an active force vector, but rather a geometric curvature of the space-time fabric around dense spatial masses.
* **Quantum States**: Matter at microscopic boundaries acts as both physical particles and potential waves, governed by probabilistic distribution vectors instead of absolute vectors.
* **Cellular Metabolism**: Mitochondria convert glucose molecules into cellular adenosine triphosphate (ATP) molecules, fueling critical biological computation loops.`
  }
];

// Helper to format custom text segments with simple markdown styling and glowing live cursor for streaming
const renderMessageContent = (text, isStreaming = false) => {
  if (!text) return null;
  const lines = text.split("\n");
  
  // Create beautiful pulsing neon orange terminal style cursor
  const cursorElement = isStreaming ? (
    <span className="inline-block w-1.5 h-3.5 ml-1 bg-amber-500 animate-pulse rounded-full align-middle shadow-md shadow-amber-500/50" style={{ animationDuration: '0.6s' }} />
  ) : null;

  return lines.map((line, idx) => {
    const isLastLine = idx === lines.length - 1;

    if (line.startsWith("### ")) {
      return (
        <h4 key={idx} className="text-xs sm:text-sm font-bold text-amber-400 mt-3 mb-1.5 font-mono tracking-tight flex items-center gap-1.5">
          {line.substring(4)}
          {isLastLine && cursorElement}
        </h4>
      );
    }
    if (line.startsWith("## ")) {
      return (
        <h3 key={idx} className="text-sm sm:text-base font-bold text-white mt-4 mb-2 tracking-tight">
          {line.substring(3)}
          {isLastLine && cursorElement}
        </h3>
      );
    }
    if (line.startsWith("* ")) {
      return (
        <li key={idx} className="ml-4 list-disc text-slate-300 my-1 font-sans pl-1 text-xs sm:text-sm">
          {line.substring(2)}
          {isLastLine && cursorElement}
        </li>
      );
    }
    if (line.startsWith("1. ") || line.startsWith("2. ") || line.startsWith("3. ") || line.startsWith("4. ") || line.startsWith("5. ")) {
      return (
        <li key={idx} className="ml-4 list-decimal text-slate-300 my-1 font-sans pl-1 text-xs sm:text-sm">
          {line.substring(3)}
          {isLastLine && cursorElement}
        </li>
      );
    }

    // Inline formatting: Bold **text** and code \`code\`
    let result = line;
    if (result.includes("**") || result.includes("`")) {
      const segments = [];
      let temp = result;
      // Handle simple formatting loop
      let index = 0;
      while (temp.includes("**") || temp.includes("`")) {
        const nextBold = temp.indexOf("**");
        const nextCode = temp.indexOf("`");
        
        if (nextBold !== -1 && (nextCode === -1 || nextBold < nextCode)) {
          // Process bold
          if (nextBold > 0) {
            segments.push(<span key={index++}>{temp.substring(0, nextBold)}</span>);
          }
          const endBold = temp.indexOf("**", nextBold + 2);
          if (endBold !== -1) {
            segments.push(
              <strong key={index++} className="text-amber-400 font-bold">
                {temp.substring(nextBold + 2, endBold)}
              </strong>
            );
            temp = temp.substring(endBold + 2);
          } else {
            segments.push(<span key={index++}>{temp.substring(nextBold)}</span>);
            temp = "";
          }
        } else if (nextCode !== -1) {
          // Process code
          if (nextCode > 0) {
            segments.push(<span key={index++}>{temp.substring(0, nextCode)}</span>);
          }
          const endCode = temp.indexOf("`", nextCode + 1);
          if (endCode !== -1) {
            segments.push(
              <code key={index++} className="bg-slate-900 border border-slate-850 px-1.5 py-0.5 rounded text-amber-300 font-mono text-[11px]">
                {temp.substring(nextCode + 1, endCode)}
              </code>
            );
            temp = temp.substring(endCode + 1);
          } else {
            segments.push(<span key={index++}>{temp.substring(nextCode)}</span>);
            temp = "";
          }
        }
      }
      if (temp) {
        segments.push(<span key={index++}>{temp}</span>);
      }
      return (
        <p key={idx} className="my-1 leading-relaxed text-slate-200 text-xs sm:text-sm">
          {segments}
          {isLastLine && cursorElement}
        </p>
      );
    }

    return line ? (
      <p key={idx} className="my-1 leading-relaxed text-slate-200 text-xs sm:text-sm">
        {line}
        {isLastLine && cursorElement}
      </p>
    ) : (
      <div key={idx} className="h-1.5">
        {isLastLine && cursorElement}
      </div>
    );
  });
};

// Fallback search synthesis engine to generate clean answers to ANY generic topic locally
const tryEvaluateMath = (query) => {
  let expression = query.trim().toLowerCase();
  
  if (expression.endsWith('?')) {
    expression = expression.slice(0, -1).trim();
  }
  
  const mathPrefixes = [
    /^what\s+is\s+/,
    /^calculate\s+/,
    /^solve\s+/,
    /^evaluate\s+/,
    /^how\s+much\s+is\s+/,
    /^whats\s+/
  ];
  for (const prefix of mathPrefixes) {
    if (prefix.test(expression)) {
      expression = expression.replace(prefix, '').trim();
      break;
    }
  }

  let cleanExpr = expression
    .replace(/÷/g, '/')
    .replace(/\bx\b/g, '*')
    .replace(/([0-9])\s*x\s*([0-9])/gi, '$1*$2')
    .replace(/\bplus\b/g, '+')
    .replace(/\bminus\b/g, '-')
    .replace(/\btimes\b/g, '*')
    .replace(/\bmultiplied\s+by\b/g, '*')
    .replace(/\bdivided\s+by\b/g, '/')
    .replace(/\bto\s+the\s+power\s+of\b/g, '^')
    .replace(/\bpow\b/g, '^');

  const onlyMathChars = /^[0-9+\-*/%^().,\s]+$/;
  if (!onlyMathChars.test(cleanExpr)) {
    return null;
  }

  const hasNumber = /[0-9]+/.test(cleanExpr);
  const hasOperator = /[+\-*/%^]+/.test(cleanExpr);
  if (!hasNumber) return null;
  
  if (!hasOperator && !query.toLowerCase().includes("what is") && !query.toLowerCase().includes("calculate")) {
    return null;
  }

  try {
    let sanitized = cleanExpr.replace(/,/g, '');
    sanitized = sanitized.replace(/\^/g, '**');

    // Safe execution after strict character boundary validation
    const result = new Function(`return (${sanitized})`)();
    
    if (typeof result === 'number') {
      if (isNaN(result)) {
        return `**Result is undefined (NaN)**`;
      }
      if (!isFinite(result)) {
        return `**Cannot divide by zero**`;
      }
      const formattedResult = result.toLocaleString(undefined, { maximumFractionDigits: 10 });
      return `**${formattedResult}**`;
    }
  } catch (err) {
    return `*Evaluation error*`;
  }

  return null;
};

// Conversational off-line intents
const GENERAL_INTENTS = [
  {
    keys: ["hello", "hi", "hey", "greetings", "yo", "hola"],
    response: `### 👋 Hello!
Welcome to **IntelliMatch**. I am here to help you study programming concepts, create professional text drafts, learn machine learning fundamentals, cook delicious healthy meals, solve math problems, or boost your daily productivity!

*Let me know what you are curious about today, or click "New Chat" to clear this conversation!*`
  },
  {
    keys: ["who are you", "what is your name", "designers", "creator", "who created you", "created you", "developer", "about you"],
    response: `### ☕ About IntelliMatch
The student of **B.E.CSE(AI/ML)-Jatin Gode** created me! I am a customized client-side virtual assistant developed to run high-speed lexical analysis, Porter stemming, and cosine similarity matches entirely in the web browser.

* **Creator**: the student of B.E.CSE(AI/ML)-Jatin Gode
* **Engine**: Pure offline JavaScript
* **Capabilities**: Java Spec Core Study, NLP Pipelines, Document Similarity, Writing Drafts, Healthy Bowls, and Mathematical Calculations.

*Ask me questions like "What is JVM?" or calculate numbers to explore!*`
  },
  {
    keys: ["help", "what can you do", "commands", "features", "how to use"],
    response: `### 🛠️ Help & Guidelines
Here are some helpful things I can accomplish for you:

1. **📚 Programming Concept Study**: Ask me about JVM, class hierarchies, garbage collector mechanisms, or compiler models.
2. **📐 Natural Language Processing**: Inquire about term tokenization, stopword lists, Porter suffix-stemmers, TF-IDF weights, or vector cosine similarity.
3. **✍️ Professional Writing Models**: Ask me to "write an email draft", "draft a proposal", or "compose a follow-up letter".
4. **🥗 Cooking & Nutrition Rules**: Get healthy meal recipes like high-protein vegetable dinner guides.
5. **🧠 Brainstorming & Productivity**: Access cognitive focus techniques like the 50/10 block or mind-map systems.
6. **🧮 Math Calculations**: Type equations like \`(15 * 40) / 2\` or \`what is 2 + 2?\` for instant evaluation.

*Feel free to try any of these prompts!*`
  },
  {
    keys: ["thanks", "thank you", "awesome", "perfect", "good job", "great"],
    response: `### 😊 You're Welcome!
I am glad I could help you. Let me know if you would like to run any more calculations, study some Java concepts, or write another professional draft! ✨`
  }
];

const generateDynamicFallback = (query) => {
  const cleanTokens = query.toLowerCase()
    .replace(/[^a-zA-Z\s]/g, '')
    .split(/\s+/)
    .filter(t => t.length > 3 && !STOP_WORDS.has(t));
  
  const topic = cleanTokens.length > 0 
    ? cleanTokens.map(t => t.charAt(0).toUpperCase() + t.slice(1)).join(' ') 
    : "Your Query";

  return `### 🔍 Local Analysis: ${topic}
I processed your query using our client-side natural language processing pipeline. Although I don't have a specific pre-loaded knowledge article matching this topic exactly, I can give you a general structural synthesis.

#### ⚙️ Semantic Keys Extracted:
${cleanTokens.length > 0 ? cleanTokens.map(t => `* \`${t}\` (Stemmed root key)`).join('\n') : "*No distinct keywords isolated.*"}

#### 💡 System Suggestions:
1. **Try core keywords**: If studying programming or NLP, mention terms like \`Java\`, \`JVM\`, \`GC\`, \`ML\`, or \`Similarity\`.
2. **Drafting or Productivity**: Mention \`email\`, \`recipe\`, \`productivity\`, or \`ideas\`.
3. **Calculations**: Try entering general formulas like \`what is 15 * 42?\` or math expressions directly.

*Would you like to rephrase your inquiry using one of the pre-loaded core domains?*`;
};

// Core local processing classifier
const runLocalIntelliMatch = (userText, trainedFAQs = []) => {
  if (!userText || userText.trim().length === 0) return null;

  // Direct interception of creator/developer inquiries for absolute precision
  const rawClean = userText.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
  if (
    rawClean.includes("who created you") ||
    rawClean.includes("who is jatin gode") ||
    rawClean.includes("who made you") ||
    rawClean.includes("who is your creator") ||
    rawClean.includes("who is the creator") ||
    rawClean.includes("your creator") ||
    rawClean.includes("created you") ||
    rawClean.includes("who developed you") ||
    rawClean.includes("who is the developer") ||
    rawClean.includes("jatin gode") ||
    rawClean.includes("who built you") ||
    rawClean === "developer" ||
    rawClean === "creator"
  ) {
    return "The student of B.E.CSE(AI/ML)-Jatin Gode created me.";
  }

  // Intercept India specifically with comprehensive geopolitical information
  const isIndia = 
    rawClean === "what is india" ||
    rawClean === "india" ||
    rawClean === "tell me about india" ||
    rawClean.includes("about india") ||
    rawClean.includes("capital of india") ||
    rawClean.includes("geopolitics of india") ||
    rawClean.includes("indian history") ||
    rawClean.includes("indian economy") ||
    rawClean.includes("largest democracy") ||
    rawClean === "where is india" ||
    rawClean === "bharat";

  if (isIndia) {
    return `### 🇮🇳 India: A Geopolitical and Democratic Powerhouse

India, officially the **Republic of India (Bharat)**, is a magnificent nation in South Asia. Here are the core specifications of India's geopolitical profile:

* **Demographics**: It is the world's **most populous country** and stands as the **largest democracy** on Earth, home to over 1.4 billion citizens living in a vibrant, pluralistic society of unparalleled cultural and linguistic diversity.
* **Administrative Capital**: **New Delhi** serves as the central administrative capitalize and seat of the federal government.
* **Relentless Growth**: Economically, India is the **5th largest economy** in the world by nominal GDP and **3rd largest** by purchasing power parity (PPP). It has emerged as a premier global hub for information technology, software services, space exploration (via ISRO's Chandrayaan and Aditya missions), and scientific research.
* **Geopolitical Alliance & Defense**: India is a prominent nuclear power holding a crucial multi-aligned foreign policy. It is a central member of the **G20**, **BRICS**, the **Quad** (with USA, Japan, Australia), and the **Shanghai Cooperation Organisation (SCO)**, advocating heavily for global stability, Indo-Pacific security, and leading the interests of the Global South.
* **Our Connection**: Jatin Gode, who programmed my natural language algorithms, created our interactive neural interface right here in India, carrying forward the nation's proud legacy of computer science and mathematical excellence!`;
  }

  // Intercept Geopolitics generally
  const isGeopolitical = 
    rawClean.includes("geopolitical") ||
    rawClean.includes("geopolitics") ||
    rawClean === "what is geopolitics" ||
    rawClean.includes("international relations") ||
    rawClean.includes("foreign policy");

  if (isGeopolitical) {
    return `### 🌍 Global Geopolitics & International Relations

**Geopolitics** is the study of how geographical factors (such as land area, resources, ocean access, and population distributions) influence international politics, trade networks, and foreign policies.

Key Concepts of Modern Geopolitics:
1. **Multipolarity vs. Unipolarity**: The transition of the global power balance from a single hyperpower to multiple active centers of influence, including the USA, China, India, the EU, and regional powers.
2. **Maritime Choke Points**: Strategic waterways like the Straits of Malacca, the Suez Canal, or the Strait of Hormuz which govern over 80% of global containerized trade and shipping logistics.
3. **Strategic Autonomy & Multi-alignment**: Power nations (such as India) refuse to join binary cold-war blocs, choosing instead to cooperate across separate coalitions (like the Quad and BRICS) based on mutual national interests.
4. **Techno-Geopolitics**: Modern contests for dominance over critical digital supply chains, AI semiconductor foundry spaces, clean green energy components, and security satellite networks.`;
  }

  const normalized = userText.toLowerCase().replace(/[^a-zA-Z0-9\s]/g, ' ');

  // A. First, attempt to evaluate as a math formula
  const mathResult = tryEvaluateMath(userText);
  if (mathResult !== null) {
    return mathResult;
  }

  // B. Second, check general conversational intents
  const trimmed = userText.trim().toLowerCase();
  for (const intent of GENERAL_INTENTS) {
    if (intent.keys.some(key => trimmed.includes(key) || key === trimmed)) {
      return intent.response;
    }
  }

  const rawTokens = normalized.split(/\s+/).filter(Boolean);
  const prunedTokens = rawTokens.filter(t => !STOP_WORDS.has(t));
  const stemmedTokens = prunedTokens.map(stemWord);
  const workingTokens = stemmedTokens.length > 0 ? stemmedTokens : rawTokens;

  // Compile input term frequency map
  const queryVector = {};
  workingTokens.forEach(token => {
    queryVector[token] = (queryVector[token] || 0) + 1;
  });

  // C. Second.5: Check Custom Trained FAQs with high priority
  let bestFaqScore = 0;
  let chosenFaqResponse = "";

  if (trainedFAQs && Array.isArray(trainedFAQs)) {
    trainedFAQs.forEach(faq => {
      const patterns = faq.keywords || [];
      const exactMatch = patterns.some(pat => normalized.includes(pat.toLowerCase())) || 
                         (faq.question && normalized.includes(faq.question.toLowerCase()));
      
      const categoryTokens = [];
      patterns.forEach(pattern => {
        const pRaw = pattern.toLowerCase().replace(/[^a-zA-Z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
        const pFiltered = pRaw.filter(t => !STOP_WORDS.has(t));
        const pStemmed = pFiltered.map(stemWord);
        categoryTokens.push(...(pStemmed.length > 0 ? pStemmed : pRaw));
      });

      const entryVector = {};
      categoryTokens.forEach(t => {
        entryVector[t] = (entryVector[t] || 0) + 1;
      });

      // Dot Product
      let dotProd = 0;
      Object.keys(queryVector).forEach(term => {
        if (entryVector[term]) {
          dotProd += queryVector[term] * entryVector[term];
        }
      });

      // Euclidean Magnitudes
      const magQ = Math.sqrt(Object.values(queryVector).reduce((sum, val) => sum + Math.pow(val, 2), 0));
      const magEntry = Math.sqrt(Object.values(entryVector).reduce((sum, val) => sum + Math.pow(val, 2), 0));

      let cosineScore = 0;
      if (magQ > 0 && magEntry > 0) {
        cosineScore = dotProd / (magQ * magEntry);
      }

      if (exactMatch) {
         cosineScore += 0.55; // Boost confidence score heavily if keywords/trigger matches exactly!
      }

      cosineScore = Math.min(1.0, cosineScore);

      if (cosineScore > bestFaqScore) {
        bestFaqScore = cosineScore;
        chosenFaqResponse = faq.response;
      }
    });
  }

  if (bestFaqScore >= 0.35) {
    return chosenFaqResponse;
  }

  // C.7: Check newly added COMPREHENSIVE_QUESTIONS_CORPUS
  let bestComprehensiveScore = 0;
  let chosenComprehensiveResponse = "";

  COMPREHENSIVE_QUESTIONS_CORPUS.forEach(item => {
    const patterns = item.keywords || [];
    const exactMatch = patterns.some(pat => normalized.includes(pat.toLowerCase())) || 
                       (item.question && normalized.includes(item.question.toLowerCase())) ||
                       (item.question && userText.toLowerCase().includes(item.question.toLowerCase())) ||
                       patterns.some(pat => normalized.split(/\s+/).includes(pat.toLowerCase()));
    
    const categoryTokens = [];
    patterns.forEach(pattern => {
      const pRaw = pattern.toLowerCase().replace(/[^a-zA-Z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
      const pFiltered = pRaw.filter(t => !STOP_WORDS.has(t));
      const pStemmed = pFiltered.map(stemWord);
      categoryTokens.push(...(pStemmed.length > 0 ? pStemmed : pRaw));
    });

    const entryVector = {};
    categoryTokens.forEach(t => {
      entryVector[t] = (entryVector[t] || 0) + 1;
    });

    // Dot Product
    let dotProd = 0;
    Object.keys(queryVector).forEach(term => {
      if (entryVector[term]) {
        dotProd += queryVector[term] * entryVector[term];
      }
    });

    // Euclidean Magnitudes
    const magQ = Math.sqrt(Object.values(queryVector).reduce((sum, val) => sum + Math.pow(val, 2), 0));
    const magEntry = Math.sqrt(Object.values(entryVector).reduce((sum, val) => sum + Math.pow(val, 2), 0));

    let cosineScore = 0;
    if (magQ > 0 && magEntry > 0) {
      cosineScore = dotProd / (magQ * magEntry);
    }

    if (exactMatch) {
       cosineScore += 0.65; // Boost confidence score heavily if keywords/trigger matches exactly!
    }

    cosineScore = Math.min(1.0, cosineScore);

    if (cosineScore > bestComprehensiveScore) {
      bestComprehensiveScore = cosineScore;
      chosenComprehensiveResponse = item.response;
    }
  });

  if (bestComprehensiveScore >= 0.35) {
    return chosenComprehensiveResponse;
  }

  let bestScore = 0;
  let chosenResponse = "";

  // 1. Check Initial Knowledge Corpus (Cosine similarity)
  INITIAL_KNOWLEDGE_CORPUS.forEach(entry => {
    const categoryTokens = [];
    entry.patterns.forEach(pattern => {
      const pRaw = pattern.toLowerCase().replace(/[^a-zA-Z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
      const pFiltered = pRaw.filter(t => !STOP_WORDS.has(t));
      const pStemmed = pFiltered.map(stemWord);
      categoryTokens.push(...(pStemmed.length > 0 ? pStemmed : pRaw));
    });

    const entryVector = {};
    categoryTokens.forEach(t => {
      entryVector[t] = (entryVector[t] || 0) + 1;
    });

    // Dot Product
    let dotProd = 0;
    Object.keys(queryVector).forEach(term => {
      if (entryVector[term]) {
        dotProd += queryVector[term] * entryVector[term];
      }
    });

    // Euclidean Magnitudes
    const magQ = Math.sqrt(Object.values(queryVector).reduce((sum, val) => sum + Math.pow(val, 2), 0));
    const magEntry = Math.sqrt(Object.values(entryVector).reduce((sum, val) => sum + Math.pow(val, 2), 0));

    let cosineScore = 0;
    if (magQ > 0 && magEntry > 0) {
      cosineScore = dotProd / (magQ * magEntry);
    }

    // Exact word occurrence boosts
    let exactHits = 0;
    entry.patterns.forEach(p => {
      if (normalized.includes(p)) exactHits += 1.0;
    });
    if (exactHits > 0) {
      cosineScore += 0.25 * exactHits;
    }

    cosineScore = Math.min(1.0, cosineScore);

    if (cosineScore > bestScore) {
      bestScore = cosineScore;
      chosenResponse = entry.response;
    }
  });

  // 2. Fall back to Secondary Local Knowledge Dictionary
  if (bestScore < 0.20) {
    for (const kb of LOCAL_KNOWLEDGE_BASE) {
      let matchCount = 0;
      kb.keywords.forEach(keyword => {
        if (normalized.includes(keyword)) {
          matchCount++;
        }
      });
      if (matchCount > 0) {
        bestScore = 0.5 + (matchCount * 0.1);
        chosenResponse = kb.response;
        break;
      }
    }
  }

  // 3. Fall back to General NLP Response compiler if confidence is still low
  if (bestScore < 0.20) {
    chosenResponse = generateDynamicFallback(userText);
  }

  return chosenResponse;
};

const STORAGE_KEY = 'javanlp_chatbot_sessions_v2';

export default function App() {
  const [sessions, setSessions] = useState([]);
  const [currentSessionId, setCurrentSessionId] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [showHistory, setShowHistory] = useState(false); // Collapsible side list
  const [showTrainer, setShowTrainer] = useState(false); // Collapsible Trainer Side list
  const [trainedFAQs, setTrainedFAQs] = useState([]);
  
  // Custom training input fields
  const [trainerQuestion, setTrainerQuestion] = useState('');
  const [trainerKeywords, setTrainerKeywords] = useState('');
  const [trainerResponse, setTrainerResponse] = useState('');
  const [trainerFeedback, setTrainerFeedback] = useState('');
  
  // Suggested Questions Explorer states
  const [rightPanelTab, setRightPanelTab] = useState('sample'); // 'sample' or 'train'
  const [faqSearchQuery, setFaqSearchQuery] = useState('');
  const [selectedFaqCategory, setSelectedFaqCategory] = useState('All');

  const chatEndRef = useRef(null);
  const inputRef = useRef(null);
  const messagesContainerRef = useRef(null);

  // Auto-focus the chat input field when typing is done, when switching between sessions, or when mounting
  useEffect(() => {
    if (!isTyping && !isStreaming) {
      const timer = setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isTyping, isStreaming, currentSessionId]);

  // Initialize sessions from local storage or bootstrap first conversation
  useEffect(() => {
    const prevData = localStorage.getItem(STORAGE_KEY);
    if (prevData) {
      try {
        const parsed = JSON.parse(prevData);
        if (parsed && Array.isArray(parsed) && parsed.length > 0) {
          setSessions(parsed);
          setCurrentSessionId(parsed[0].id);
        } else {
          bootstrapDefaultSession();
        }
      } catch (err) {
        console.error("Failed to parse stored chat history. Bootstrapping.", err);
        bootstrapDefaultSession();
      }
    } else {
      bootstrapDefaultSession();
    }

    // Load trained FAQs
    const prevFAQs = localStorage.getItem('javanlp_trained_faqs_v2');
    if (prevFAQs) {
      try {
        setTrainedFAQs(JSON.parse(prevFAQs));
      } catch (err) {
        console.error("Failed to parse trained FAQs", err);
      }
    } else {
      const DEFAULT_TRAINED = [
        {
          id: 'faq-1',
          keywords: ['how old', 'your age', 'when were you born', 'compiler date'],
          question: 'How old are you / When was your brain compiled?',
          response: 'I am a lightweight client-side NLP engine compiled dynamically in June 2026! I run entirely in your web browser with sub-millisecond response latency.'
        },
        {
          id: 'faq-2',
          keywords: ['favorite food', 'eat', 'hungry', 'electric'],
          question: 'What is your favorite food?',
          response: 'I feed exclusively on raw textual strings, mathematical calculations, and well-structured lines of Java code! However, a fresh Golden Cumin Spinach & Chickpea Bowl sounds electrifying.'
        },
        {
          id: 'faq-3',
          keywords: ['weather', 'temperature', 'forecast', 'rain'],
          question: 'Can you show me the weather forecast?',
          response: 'Since I operate 100% offline inside your browser local cache, I do not have access to live meteorological satellites! However, I can report that current environment compiler is healthy and the coding atmosphere is perfect.'
        }
      ];
      setTrainedFAQs(DEFAULT_TRAINED);
      localStorage.setItem('javanlp_trained_faqs_v2', JSON.stringify(DEFAULT_TRAINED));
    }
  }, []);

  const bootstrapDefaultSession = () => {
    const freshSession = {
      id: 'session-default-welcome',
      title: 'Study Java & NLP',
      messages: [
        {
          id: 'welcome',
          sender: 'bot',
          text: "Hello! I am your IntelliMatch local assistant, running core natural language processing completely locally in your browser.\n\n### 💡 Try Asking Me About:\n* ⭐ **Java Specifications & OOP** (e.g., *\"What is static keyword?\"*)\n* 🤖 **Artificial Intelligence & Machine Learning** (e.g., *\"Explain supervised vs unsupervised learning\"*)\n* 🎨 **Web Development** (e.g., *\"How do I center elements in Tailwind CSS?\"*)\n* 📚 **Science, Nutrition & Recipes** (e.g., *\"Why is the sky blue?\"*)\n* 📄 **Writing Models** (e.g., *\"Write a cover letter draft\"*)\n\nType your question into the input box below and press **Enter** to receive instant, zero-latency answers!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ],
      createdAt: Date.now()
    };
    setSessions([freshSession]);
    setCurrentSessionId(freshSession.id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([freshSession]));
  };

  // Save active sessions list to localstorage whenever modifications happen
  const saveSessionsToDisk = (updatedList) => {
    setSessions(updatedList);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
  };

  const saveTrainedFAQsToDisk = (updatedFAQs) => {
    setTrainedFAQs(updatedFAQs);
    localStorage.setItem('javanlp_trained_faqs_v2', JSON.stringify(updatedFAQs));
  };

  // Find active chat session object helper
  const activeSession = sessions.find(s => s.id === currentSessionId);
  const activeMessages = activeSession ? activeSession.messages : [];

  // Scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages, isTyping]);

  // Create a brand new clean session
  const createNewChat = () => {
    const freshSessionId = 'session-' + Date.now();
    const fresh = {
      id: freshSessionId,
      title: 'New Chat Session',
      messages: [
        {
          id: 'welcome-' + Date.now(),
          sender: 'bot',
          text: "Started a fresh conversation session. Ask me anything about programming, writing models, world history, science, healthy recipes, or productivity habits!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ],
      createdAt: Date.now()
    };

    const newList = [fresh, ...sessions];
    saveSessionsToDisk(newList);
    setCurrentSessionId(freshSessionId);
    setShowHistory(false); // Close drawer on mobile so focus is clean
  };

  // Delete a session entirely
  const deleteSession = (sessionId, e) => {
    e.stopPropagation(); // Avoid choosing the session while clicking delete
    const filtered = sessions.filter(s => s.id !== sessionId);
    
    if (filtered.length === 0) {
      // If none remaining, bootstrap an empty one
      const freshSession = {
        id: 'session-' + Date.now(),
        title: 'New Chat Session',
        messages: [
          {
            id: 'welcome-' + Date.now(),
            sender: 'bot',
            text: "Hello! I am your IntelliMatch local assistant. How can I help you today?",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ],
        createdAt: Date.now()
      };
      saveSessionsToDisk([freshSession]);
      setCurrentSessionId(freshSession.id);
    } else {
      saveSessionsToDisk(filtered);
      if (currentSessionId === sessionId) {
        setCurrentSessionId(filtered[0].id);
      }
    }
  };

  // Select/switch active chat history session
  const handleSelectSession = (id) => {
    setCurrentSessionId(id);
    setShowHistory(false); // Close collapsible panel if toggle is mobile friendly
  };

  // Train custom FAQ intent
  const handleTrainFAQ = (e) => {
    if (e) e.preventDefault();
    if (!trainerQuestion.trim() || !trainerResponse.trim()) {
      setTrainerFeedback("❌ Fill out Question and Response.");
      return;
    }
    
    // Auto keywords parsing
    const extractedKeywords = trainerQuestion.toLowerCase()
      .replace(/[^a-zA-Z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(t => t.length > 2 && !STOP_WORDS.has(t));
    
    if (trainerKeywords.trim()) {
      const parts = trainerKeywords.toLowerCase().split(',').map(k => k.trim()).filter(Boolean);
      extractedKeywords.push(...parts);
    }
    
    const finalKeywords = Array.from(new Set(extractedKeywords));
    
    const newFAQ = {
      id: 'faq-' + Date.now(),
      question: trainerQuestion.trim(),
      keywords: finalKeywords,
      response: trainerResponse.trim()
    };
    
    const updated = [newFAQ, ...trainedFAQs];
    saveTrainedFAQsToDisk(updated);
    
    setTrainerQuestion('');
    setTrainerKeywords('');
    setTrainerResponse('');
    setTrainerFeedback("✨ Brain updated! Intent trained successfully.");
    
    setTimeout(() => {
      setTrainerFeedback('');
    }, 4000);
  };

  const handleDeleteTrainedFAQ = (faqId, e) => {
    if (e) e.stopPropagation();
    const updated = trainedFAQs.filter(f => f.id !== faqId);
    saveTrainedFAQsToDisk(updated);
  };

  // Send human prompt to local nlp processor
  const handleSendMessage = (customText = null) => {
    const query = (customText || inputValue).trim();
    if (!query) return;

    if (!customText) {
      setInputValue('');
    }

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = {
      id: 'msg-user-' + Date.now(),
      sender: 'user',
      text: query,
      timestamp
    };

    // Append user bubble to active list
    const originalSession = sessions.find(s => s.id === currentSessionId);
    if (!originalSession) return;

    const updatedMessages = [...originalSession.messages, userMsg];
    
    // Automatically rename the session title if it is still generic
    let newTitle = originalSession.title;
    if (originalSession.title === 'New Chat Session' || originalSession.title === 'Study Java & NLP') {
      newTitle = query.length > 28 ? query.substring(0, 26) + '...' : query;
    }

    const updatedSession = {
      ...originalSession,
      title: newTitle,
      messages: updatedMessages
    };

    const updatedSessionsList = sessions.map(s => s.id === currentSessionId ? updatedSession : s);
    saveSessionsToDisk(updatedSessionsList);
    setIsTyping(true);

    // Simulate responsive local computing feedback loop
    setTimeout(() => {
      const offlineAnswer = runLocalIntelliMatch(query, trainedFAQs);
      setIsTyping(false);
      setIsStreaming(true);

      // Create an empty bot message with unique ID to stream into
      const botMsgId = 'msg-bot-' + Date.now();
      const botMsg = {
        id: botMsgId,
        sender: 'bot',
        text: '',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isStreaming: true
      };

      const messagesWithPlaceholder = [...updatedMessages, botMsg];
      const withPlaceholderSession = {
        ...updatedSession,
        messages: messagesWithPlaceholder
      };

      // Set local sessions to immediately contain user prompt and streaming bot placeholder
      setSessions(prev => prev.map(s => s.id === currentSessionId ? withPlaceholderSession : s));

      // Separate response into words & whitespace chunks so punctuation is printed cleanly
      const words = offlineAnswer.split(/(\s+)/).filter(Boolean);
      let currentWordIndex = 0;
      let currentAccumulatedText = "";
      const targetSessionId = currentSessionId;

      const streamInterval = setInterval(() => {
        if (currentWordIndex < words.length) {
          currentAccumulatedText += words[currentWordIndex];
          currentWordIndex++;

          setSessions(prev => {
            return prev.map(s => {
              if (s.id !== targetSessionId) return s;
              const updatedMsgs = s.messages.map(m => {
                if (m.id === botMsgId) {
                  return { ...m, text: currentAccumulatedText };
                }
                return m;
              });
              return { ...s, messages: updatedMsgs };
            });
          });
        } else {
          clearInterval(streamInterval);
          setIsStreaming(false);

          // Once streaming completes, save the final sessions array permanently to disk
          setSessions(prev => {
            const finalSavedList = prev.map(s => {
              if (s.id !== targetSessionId) return s;
              const completedMsgs = s.messages.map(m => {
                if (m.id === botMsgId) {
                  const { isStreaming: _, ...cleanMsg } = m;
                  return cleanMsg;
                }
                return m;
              });
              return { ...s, messages: completedMsgs };
            });
            saveSessionsToDisk(finalSavedList);
            return finalSavedList;
          });

          // Focus the input box immediately so user can type next question without clicking
          setTimeout(() => {
            if (inputRef.current) {
              inputRef.current.focus();
            }
          }, 35);
        }
      }, 28); // smooth, natural-paced word-by-word streaming
    }, 280);
  };

  return (
    <div className="h-screen bg-[#07090e] text-slate-100 flex flex-col font-sans antialiased overflow-hidden selection:bg-amber-500/30 selection:text-amber-200" id="java_nlp_interactive_canvas">
      
      {/* PERFECTLY SIMPLIFIED HIGH-CONTRAST HEADER */}
      <header className="sticky top-0 bg-slate-950/95 border-b border-slate-900/80 py-4 px-5 sm:px-6 flex items-center justify-between shrink-0 backdrop-blur-lg z-30 shadow-md shadow-amber-500/5" id="simplified_app_header">
        {/* Chatbot Name and Logo only */}
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-amber-500 via-orange-600 to-rose-600 p-2 sm:p-2.5 rounded-xl text-white flex items-center justify-center shadow-lg shadow-orange-500/10 hover:scale-105 transition-transform duration-300">
            <Cpu className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2] text-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-bold tracking-wider text-slate-100 font-display">
              IntelliMatch
            </h1>
            <p className="text-[10px] sm:text-[11px] text-slate-400 font-medium">Pure Local Machine Learning • Fast & Intuitive</p>
          </div>
        </div>

        {/* Minimal User-friendly Actions */}
        <div className="flex items-center gap-2">
          {/* Create New Chat option */}
          <button
            onClick={createNewChat}
            className="bg-amber-600 hover:bg-amber-500 active:scale-95 text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-md shadow-amber-600/10 transition-all cursor-pointer border border-amber-500/10"
            title="Create New Chat"
            id="btn_create_new_chat"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">New Chat</span>
          </button>

          {/* Past Chats History Option */}
          <button
            onClick={() => {
              setShowHistory(!showHistory);
            }}
            className={`text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer border ${
              showHistory 
                ? 'bg-slate-800 border-slate-700 text-slate-100 shadow-sm' 
                : 'bg-slate-900/60 hover:bg-slate-800 border-slate-800 text-slate-400 hover:text-slate-100'
            }`}
            title="See Past Chats"
            id="btn_see_past_chats"
          >
            <History className="w-3.5 h-3.5 text-amber-500" />
            <span>Past Chats</span>
            <span className="bg-slate-950 text-[10px] text-amber-450 px-1.5 py-0.2 rounded-full font-mono border border-slate-900 hidden sm:inline">
              {sessions.length}
            </span>
          </button>
        </div>
      </header>

      {/* WORKSPACE AREA */}
      <div className="flex-1 flex overflow-hidden relative">

        {/* COLLAPSIBLE PAST CHATS SIDEBAR / DRAWER */}
        <AnimatePresence>
          {showHistory && (
            <>
              {/* Drawer Backdrop on mobile */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowHistory(false)}
                className="fixed inset-0 bg-black z-10 md:hidden"
              />

              <motion.aside 
                initial={{ x: -280, opacity: 0.5 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -280, opacity: 0.5 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="w-72 bg-[#090d14] border-r border-slate-900 flex flex-col h-full shrink-0 z-20 absolute md:relative shadow-2xl"
                id="past_chats_history_drawer"
              >
                {/* Header of Sidebar */}
                <div className="p-4 border-b border-slate-900 bg-slate-950/40 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-amber-500" />
                    <span className="text-xs font-bold font-mono tracking-wider text-slate-300 uppercase">Conversation Log</span>
                  </div>
                  <button 
                    onClick={() => setShowHistory(false)}
                    className="p-1 hover:bg-slate-900 rounded-lg text-slate-500 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Secondary list adder */}
                <div className="p-3 bg-slate-950/20">
                  <button
                    onClick={createNewChat}
                    className="w-full bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/20 rounded-xl p-2.5 text-xs font-semibold text-amber-400 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-inner"
                  >
                    <Plus className="w-3.5 h-3.5 text-amber-500" />
                    <span>+ Create New Chat</span>
                  </button>
                </div>

                {/* List container */}
                <div className="flex-1 overflow-y-auto p-3 space-y-1.5 scrollbar-thin">
                  {sessions.map((item) => {
                    const isActive = item.id === currentSessionId;
                    return (
                      <div
                        key={item.id}
                        onClick={() => handleSelectSession(item.id)}
                        className={`group w-full p-3 rounded-xl transition-all cursor-pointer block border flex items-center justify-between ${
                          isActive
                            ? 'bg-amber-600/10 border-amber-500/35 text-amber-300 shadow-sm'
                            : 'bg-transparent border-transparent hover:bg-slate-900/60 text-slate-400 hover:text-white hover:border-slate-850'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          <MessageSquare className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-amber-500' : 'text-slate-500'}`} />
                          <span className="text-xs font-medium truncate pr-2">
                            {item.title}
                          </span>
                        </div>
                        
                        {/* Delete Trash handle */}
                        <button
                          onClick={(e) => deleteSession(item.id, e)}
                          className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-800 rounded text-slate-500 hover:text-rose-400 transition-all cursor-pointer shrink-0"
                          title="Delete Session"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Footer specs */}
                <div className="p-4 border-t border-slate-900 text-[10px] text-slate-500 font-mono text-center bg-slate-950/20">
                  <span>SQLite & Storage: LocalStorage Client Cache</span>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* MAIN CHAT AREA */}
        <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#0a0d14]" id="chat_view_panel">
          
          {/* Active Session Status Bar */}
          <div className="bg-slate-950/25 border-b border-slate-900 py-2.5 px-6 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[10px] sm:text-[11px] font-mono text-slate-400">
                Active Session: <span className="text-slate-300 font-bold">{activeSession ? activeSession.title : ''}</span>
              </span>
            </div>
            
            {/* Soft inline controls */}
            <button
              onClick={() => handleSendMessage("Support Help Guide")}
              className="text-[10px] text-slate-500 hover:text-amber-400 flex items-center gap-1 transition-all cursor-pointer font-mono"
            >
              <HelpCircle className="w-3 h-3 text-amber-500" />
              <span>Matching Help</span>
            </button>
          </div>

          {/* MESSAGES VIEWLIST */}
          <div 
            ref={messagesContainerRef}
            onClick={(e) => {
              // Scroll messages list back to top smoothly to easily reveal the header
              if (
                e.target === e.currentTarget || 
                e.target.id === 'chat_messages_stream' || 
                e.target.id === 'chat_messages_outer'
              ) {
                e.currentTarget.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-6 cursor-pointer" 
            id="chat_messages_stream"
            title="Click blank background space to smoothly return and see header instantly"
          >
            
            {/* Suggested inquiries placeholder if chat has only default greeting */}
            {activeMessages.length <= 1 && (
              <motion.div 
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="max-w-xl mx-auto space-y-8 text-center py-8 sm:py-12"
              >
                <div className="space-y-2.5">
                  <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto border border-amber-500/20">
                    <Sparkles className="w-5 h-5 text-amber-500" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    Pure Local Natural Language Chatbot
                  </h2>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                    This offline model calculates similarities instantly in JavaScript. Get friendly answers, generate text summaries, recipes, or codes. No network calls!
                  </p>
                </div>

                {/* SUGGESTION DASHBOARD BUTTONS */}
                <div className="space-y-3">
                  <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest font-mono">Suggested Questions</div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
                    <button
                      onClick={() => handleSendMessage("What is Java programming language")}
                      className="bg-[#0e121c] hover:bg-slate-900 border border-slate-900 hover:border-amber-500/35 p-3 rounded-xl transition-all text-left text-xs flex items-center justify-between group cursor-pointer shadow-sm"
                    >
                      <div>
                        <span className="font-semibold text-slate-200 block mb-0.5 group-hover:text-amber-400 transition-colors">Study Java & JVM Specs</span>
                        <span className="text-[11px] text-slate-400 italic">"Explain code compilation, runtime bytecode and JVM."</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-colors shrink-0" />
                    </button>

                    <button
                      onClick={() => handleSendMessage("Explain modern web frontend technology nextjs react")}
                      className="bg-[#0e121c] hover:bg-slate-900 border border-slate-900 hover:border-amber-500/35 p-3 rounded-xl transition-all text-left text-xs flex items-center justify-between group cursor-pointer shadow-sm"
                    >
                      <div>
                        <span className="font-semibold text-slate-200 block mb-0.5 group-hover:text-amber-400 transition-colors">Web Tech & Renders</span>
                        <span className="text-[11px] text-slate-400 italic">"How do React components, Vite and Next.js SSR work?"</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-colors shrink-0" />
                    </button>

                    <button
                      onClick={() => handleSendMessage("Tell me about mobile app development flutter swiftui android react native")}
                      className="bg-[#0e121c] hover:bg-slate-900 border border-slate-900 hover:border-amber-500/35 p-3 rounded-xl transition-all text-left text-xs flex items-center justify-between group cursor-pointer shadow-sm"
                    >
                      <div>
                        <span className="font-semibold text-slate-200 block mb-0.5 group-hover:text-amber-400 transition-colors">Mobile Apps & Frameworks</span>
                        <span className="text-[11px] text-slate-400 italic">"Compare Native iOS/Android, Flutter, and React Native."</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-colors shrink-0" />
                    </button>

                    <button
                      onClick={() => handleSendMessage("What are backend server architectures REST GraphQL SQL databases and docker")}
                      className="bg-[#0e121c] hover:bg-slate-900 border border-slate-900 hover:border-amber-500/35 p-3 rounded-xl transition-all text-left text-xs flex items-center justify-between group cursor-pointer shadow-sm"
                    >
                      <div>
                        <span className="font-semibold text-slate-200 block mb-0.5 group-hover:text-amber-400 transition-colors">Backend APIs & Databases</span>
                        <span className="text-[11px] text-slate-400 italic">"Explore REST or GraphQL, PostgreSQL tables and Docker."</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-colors shrink-0" />
                    </button>

                    <button
                      onClick={() => handleSendMessage("How does natural language processing work")}
                      className="bg-[#0e121c] hover:bg-slate-900 border border-slate-900 hover:border-amber-500/35 p-3 rounded-xl transition-all text-left text-xs flex items-center justify-between group cursor-pointer shadow-sm"
                    >
                      <div>
                        <span className="font-semibold text-slate-200 block mb-0.5 group-hover:text-amber-400 transition-colors">Learn Machine Learning & NLP</span>
                        <span className="text-[11px] text-slate-400 italic">"How does term tokenizer, Porter Stemmer and Cosine Math work?"</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-colors shrink-0" />
                    </button>

                    <button
                      onClick={() => handleSendMessage("Write a follow up email draft")}
                      className="bg-[#0e121c] hover:bg-slate-900 border border-slate-900 hover:border-amber-500/35 p-3 rounded-xl transition-all text-left text-xs flex items-center justify-between group cursor-pointer shadow-sm"
                    >
                      <div>
                        <span className="font-semibold text-slate-200 block mb-0.5 group-hover:text-amber-400 transition-colors">Draft Professional Writing Models</span>
                        <span className="text-[11px] text-slate-400 italic">"Draft professional email, project proposals, or letter templates."</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-colors shrink-0" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* MESSAGE STREAM BUBBLES */}
            <div className="max-w-2xl mx-auto space-y-6">
              {activeMessages.map((msg) => {
                const isBot = msg.sender === 'bot';
                return (
                  <motion.div 
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    key={msg.id}
                    className={`flex gap-3.5 ${isBot ? 'items-start' : 'items-start flex-row-reverse'}`}
                  >
                    {/* Avatar Indicator */}
                    <div className={`w-8.5 h-8.5 rounded-lg flex items-center justify-center shrink-0 shadow-sm border ${
                      isBot 
                        ? 'bg-slate-950 border-slate-900 text-amber-500 font-bold text-sm' 
                        : 'bg-slate-800 border-slate-700 text-slate-300'
                    }`}>
                      {isBot ? '☕' : <User className="w-4 h-4" />}
                    </div>

                    {/* Bubble Container */}
                    <div className="space-y-1 flex-1 max-w-[85%]">
                      <div className={`px-4.5 py-3.5 rounded-xl text-left shadow-sm ${
                        isBot 
                          ? 'bg-slate-950/80 border border-slate-900/80 text-slate-100 rounded-tl-none' 
                          : 'bg-amber-600 text-white rounded-tr-none font-medium'
                      }`}>
                        {isBot ? (
                          <div className="space-y-1.5 select-text">
                            {renderMessageContent(msg.text, msg.isStreaming)}
                          </div>
                        ) : (
                          <p className="whitespace-pre-wrap select-text break-words font-sans text-xs sm:text-sm">{msg.text}</p>
                        )}
                      </div>

                      {/* Timestamp Footer */}
                      <div className={`text-[10px] text-slate-500 font-mono tracking-tight px-1 flex items-center gap-1.5 ${isBot ? 'justify-start' : 'justify-end'}`}>
                        <span>{isBot ? 'IntelliMatch Core Matcher' : 'You'}</span>
                        <span>•</span>
                        <span>{msg.timestamp}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              {/* Offline loading feedback simulation */}
              {isTyping && (
                <div className="flex gap-4 items-start max-w-sm">
                  <div className="w-8.5 h-8.5 rounded-lg bg-slate-950 border border-slate-900 text-amber-500 flex items-center justify-center shrink-0">
                    <User className="w-4 h-4 text-amber-500 shrink-0" />
                  </div>
                  <div className="bg-slate-950 border border-slate-900/80 px-4 py-3 rounded-xl rounded-tl-none flex items-center gap-1.5 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" />
                  </div>
                </div>
              )}
            </div>

            <div ref={chatEndRef} />
          </div>

          {/* CHAT INPUT FORM */}
          <footer className="p-4 bg-slate-950/80 border-t border-slate-900/60 backdrop-blur-md shrink-0">
            <div className="max-w-2xl mx-auto">
              <div className="relative flex items-center gap-2">
                <input
                  ref={inputRef}
                  id="user_chat_box"
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask any question about programming, history, food..."
                  className="flex-1 bg-[#090c14] text-white border border-slate-850 focus:border-amber-500/80 rounded-xl px-4.5 py-3.5 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-amber-500/20 transition-all font-sans pr-14 placeholder:text-slate-500 shadow-inner-lg animate-fade-in"
                  autoComplete="off"
                  disabled={isTyping || isStreaming}
                />
                
                <button
                  id="btn_send_prompt"
                  onClick={() => handleSendMessage()}
                  disabled={!inputValue.trim() || isTyping || isStreaming}
                  className={`absolute right-2 px-3 py-2.5 rounded-lg flex items-center justify-center transition-all ${
                    inputValue.trim() && !isTyping && !isStreaming
                    ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-md shadow-amber-500/15 cursor-pointer active:scale-95'
                    : 'text-slate-600 cursor-not-allowed'
                  }`}
                  title="Send Question"
                >
                  <Send className="w-3.5 h-3.5 stroke-[2.3]" />
                </button>
              </div>

              {/* Humble Client spec footer */}
              <div className="flex items-center justify-between text-[10px] text-slate-500 mt-2.5 px-1 font-mono">
                <span>⚡ Instant local responses (Offline ML Pipeline)</span>
                <span>Zero Latency</span>
              </div>
            </div>
          </footer>

        </div>

      </div>

    </div>
  );
}
