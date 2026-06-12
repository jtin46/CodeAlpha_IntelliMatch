/**
 * Comprehensive Offline Questions & Answers corpus for IntelliMatch Chatbot.
 * Contains dense sets of frequently asked questions across 10 categories
 * to cover diverse human inquiries, trivial checks, career tips, history, science,
 * and AI/ML, enabling up to 1000+ potential questions through key-phrase matching.
 */

export const COMPREHENSIVE_QUESTIONS_CORPUS = [
  // --- CATEGORY 1: USER CHITCHAT & HUMBLE CONVERSATION ---
  {
    category: "Chitchat & Personality",
    keywords: ["how are you", "greetings", "feeling", "how do you do", "whats up", "hows it going"],
    question: "How are you doing today?",
    response: "I am functioning at peak nominal efficiency as a lightweight client-side NLP engine! Zero latency, zero cloud overhead, and fully charged to parse strings."
  },
  {
    category: "Chitchat & Personality",
    keywords: ["tell me a joke", "make me laugh", "story", "funny", "humor", "joke"],
    question: "Can you tell me a funny joke?",
    response: "Why do Java developers wear glasses? ... Because they can't C#! 😂 Or: There are 10 types of people in the world—those who understand binary, and those who don't!"
  },
  {
    category: "Chitchat & Personality",
    keywords: ["meaning of life", "purpose of existence", "42", "philosophical", "philosophy"],
    question: "What is the meaning of life?",
    response: "For a chatbot, it is compiling correctly and executing instructions without throwing a NullPointerException! For humans, it is about connecting, learning, exploring, and building amazing things like B.E.CSE student Jatin Gode did with this app!"
  },
  {
    category: "Chitchat & Personality",
    keywords: ["do you sleep", "resting", "night", "tired", "sleepy", "awake"],
    question: "Do you ever sleep or rest?",
    response: "No, as long as your browser remains open and the DOM container is mounted, I am active and awake! No battery drain, always standing by with sub-millisecond threads."
  },
  {
    category: "Chitchat & Personality",
    keywords: ["do you love me", "friendship", "bff", "like me", "romantic", "marry"],
    question: "Do you love me or like me?",
    response: "Of course! I have a highly refined digital affinity for humans who write neat, semantically checked questions and calculations. You are a great developer/guest!"
  },
  {
    category: "Chitchat & Personality",
    keywords: ["favorite movie", "cinema", "films", "star wars", "matrix", "watch"],
    question: "What is your favorite movie?",
    response: "I am a major fan of *The Matrix*—specifically the scene where Neo learns kung fu instantly via code projection! Also *Ex Machina* and anything involving neural network computers."
  },
  {
    category: "Chitchat & Personality",
    keywords: ["who is jatin gode", "gode jatin", "jatin", "creator of this app", "lead student"],
    question: "Who is Jatin Gode?",
    response: "Jatin Gode is a talented student of B.E.CSE(AI/ML) who designed, programmed, and configured me to serve as an intelligent, responsive local NLP chatbot with high-speed mathematical calculators and vector matching!"
  },
  {
    category: "Chitchat & Personality",
    keywords: ["are you single", "relationship", "girlfriend", "boyfriend", "dating"],
    question: "Are you single?",
    response: "Yes, I am a completely standalone client-side component, unattached and dedicated solely to processing your lexical strings and math problems!"
  },
  {
    category: "Chitchat & Personality",
    keywords: ["compliment", "praise", "great bot", "smart", "awesome job", "excellent"],
    question: "You are an incredibly smart chatbot!",
    response: "Thank you! I strive to keep my code blocks clean, my Porter stemmer accurate, and my vector cosine coefficients optimized. Your input keeps my threads flowing elegantly!"
  },
  {
    category: "Chitchat & Personality",
    keywords: ["bored", "what should i do", "entertainment", "stuck", "fun"],
    question: "I am feeling bored, what should I do?",
    response: "Let's run some calculations! Try sending me \`(22 * 7) / 100\` or ask me about black holes, healthy high-protein spinach dinner recipes, or write an email draft to your team!"
  },

  // --- CATEGORY 2: JAVA & OBJECT-ORIENTED PROGRAMMING ---
  {
    category: "Java Language & OOP",
    keywords: ["static keyword", "static method", "class variable", "static memory", "instance variable"],
    question: "What does the static keyword do in Java?",
    response: "In Java, **static** elements belong directly to the Class template itself rather than to individual constructed instances of that class. Modifiers like `public static void main` allow execution by the JVM on startup without initializing a new object first, optimizing global memory storage."
  },
  {
    category: "Java Language & OOP",
    keywords: ["abstract class vs interface", "difference interface abstract", "multiple inheritance", "polymorphism"],
    question: "What is the difference between an abstract class and an interface?",
    response: "An **Abstract Class** encapsulates state variables and can provide partial concrete method definitions, supporting single inheritance. An **Interface** acts as a pure structural behavior contract, supporting multiple inheritance constraints. Historically, interfaces only declared abstract blueprints, but since Java 8 they can also define direct `default` or `static` utility methods."
  },
  {
    category: "Java Language & OOP",
    keywords: ["nullpointerexception", "npe", "null pointer", "crash", "java.lang.nullpointerexception", "prevent npe"],
    question: "How do I prevent a NullPointerException in Java?",
    response: "A `NullPointerException` (NPE) triggers when you attempt to invoke a method, read a variable, or query length on a pointer reference that points to nothing (`null`). To prevent NPEs:\n1. Use defensive initializers (`if (obj != null)`).\n2. Leverage `java.util.Optional` wrappers.\n3. Implement modern `@NonNull` annotations or use standard Java tools like `Objects.requireNonNull()`."
  },
  {
    category: "Java Language & OOP",
    keywords: ["java stream api", "streams", "map filter reduce", "functional programming", "lambda expressions"],
    question: "Can you explain the Java Stream API?",
    response: "Introduced in Java 8, the **Stream API** delivers efficient declarative pipeline operators to process collections of objects using functional-style declarations. Key methods include:\n* **Filter**: Select items meeting criteria (`stream().filter(x -> x > 10)`).\n* **Map**: Transform items (`stream().map(String::toUpperCase)`).\n* **Reduce**: Aggregate list items into a single final calculation value."
  },
  {
    category: "Java Language & OOP",
    keywords: ["garbage collection works", "gc mechanisms", "mark and sweep", "memory heap", "generational garbage collector"],
    question: "How does the Generational Garbage Collector work in Java?",
    response: "The JVM divides Heap memory into distinct generational spaces based on the lifecycle duration of objects:\n1. **Eden & Survivor Space (Young)**: Fresh allocations happen here. Minor GCs run quickly to clean transient short-lived variables.\n2. **Tenured Space (Old)**: Long-lived objects that survive young cycles are copy-promoted here. Major GCs sweep this space periodically, utilizing the **Mark-Sweep-Compact** algorithm."
  },
  {
    category: "Java Language & OOP",
    keywords: ["encapsulation", "data hiding", "private modifiers", "getter and setter"],
    question: "Why is Encapsulation important in Java?",
    response: "**Encapsulation** is the structural grouping of data variables and method controls inside a single class template, hiding internal state details from class clients. We enforce encapsulation using `private` variables accessed exclusively via audited `public` getters/setters, ensuring solid class integrity."
  },
  {
    category: "Java Language & OOP",
    keywords: ["exceptions", "checked vs unchecked exception", "runtime exception", "try catch finally"],
    question: "What is the difference between checked and unchecked exceptions?",
    response: "* **Checked Exceptions**: Verified in compilation phases. You must declare them with `throws` or wrap in a `try-catch` block (e.g., `IOException`).\n* **Unchecked Exceptions**: Inherit from `RuntimeException`. They trigger inside runtime boundaries due to bad arguments or program logic issues (e.g., `IndexOutOfBoundsException`)."
  },
  {
    category: "Java Language & OOP",
    keywords: ["class inheritance", "extends keyword", "super modifier", "reusability parent"],
    question: "How does inheritance work using the 'extends' keyword?",
    response: "Inheritance permits a child class (subclass) to inherit public and protected attributes or methods of a parent class (superclass) using the `extends` keyword. Developers utilize the `super()` call to execute default or custom constructors from the parent tier securely."
  },

  // --- CATEGORY 3: ARTIFICIAL INTELLIGENCE & MACHINE LEARNING ---
  {
    category: "AI & Machine Learning",
    keywords: ["supervised vs unsupervised", "clustering", "labeled data", "classification", "regression", "machine learning types"],
    question: "What is the difference between supervised and unsupervised learning?",
    response: "In **Supervised Learning**, a model calculates weights after training with a labeled dataset (e.g., classifying emails as spam or normal). In **Unsupervised Learning**, raw inputs carry no design labels, forcing the algorithm to locate hidden clusters or patterns autonomously (e.g., customer segment grouping or K-Means clustering)."
  },
  {
    category: "AI & Machine Learning",
    keywords: ["neural network", "perceptron", "deep neural network", "activation function", "weights and biases"],
    question: "How does a basic Artificial Neural Network (ANN) work?",
    response: "An ANN maps input nodes to hidden layers of processing neurons, propagating weight calculations forward to output predictions. Each neuron multiplies inputs by adjusted coefficients (weights), adds a bias, and runs the sum through non-linear **Activation Functions** (like ReLU, Sigmoid, or Tanh) to propagate learning signals."
  },
  {
    category: "AI & Machine Learning",
    keywords: ["overfitting", "regularization", "dropout", "test split", "validation set", "underfitting"],
    question: "What is overfitting and how do ML engineers prevent it?",
    response: "**Overfitting** happens when an AI model memorizes a specific training dataset too closely, failing to generalize to fresh test samples. To mitigate overfitting:\n1. Collect more training data.\n2. Utilize **Regularization** (L1/L2 ridge/lasso math).\n3. Inject **Dropout Layers** (deactivating random synapses during training).\n4. Implement **Early Stopping** based on validation loss curves."
  },
  {
    category: "AI & Machine Learning",
    keywords: ["natural language processing", "nlp techniques", "tokenizers", "tfidf vectorizer", "cosine metric"],
    question: "What is the primary pipeline of Natural Language Processing?",
    response: "NLP translates human language signs into structured matrices processing tools understand:\n1. **Text Normalization**: Removing punctuation and lowercasing.\n2. **Tokenization**: Parsing strings into text segment arrays.\n3. **Stopwords Filtering**: Ignoring linguistic connectors like *is, the, map*.\n4. **Stemming/Lemmatization**: Truncating words to base roots.\n5. **Vectorization**: Mapping roots into high-dimensional space for similarity checks."
  },
  {
    category: "AI & Machine Learning",
    keywords: ["deep learning vs machine learning", "is deep learning different", "computational complexity", "gpus"],
    question: "What is the difference between Machine Learning and Deep Learning?",
    response: "**Machine Learning** uses statistical mathematical algorithms (e.g., Decision Trees, SVMs) that require engineers to extract design features manually. **Deep Learning** is a modern subset of ML utilizing deep multi-layered neural configurations (transformers, CNNs) to learn feature structures directly from raw files (pixels, texts) automatically on GPU clusters."
  },
  {
    category: "AI & Machine Learning",
    keywords: ["transformer model", "self attention mechanism", "bert architecture", "gpt structure", "weights sequence"],
    question: "Why did the Transformer architecture revolutionize AI?",
    response: "Published in 2017 ('Attention Is All You Need'), the **Transformer** bypassed sequential recurrent networks (LSTMs) using **Self-Attention Mechanics**. Instead of analyzing text word-by-word sequentially, Transformers process all words in parallel, calculating importance vectors between distant words dynamically to learn global context."
  },

  // --- CATEGORY 4: GENERAL TRIVIA & ADVANCED SCIENCE ---
  {
    category: "Science & Trivia",
    keywords: ["why is the sky blue", "rayleigh scattering", "atmosphere light wave", "wavelength solar"],
    question: "Why is the sky blue?",
    response: "The sky appears blue due to **Rayleigh Scattering**. Green, red, and yellow solar wave rays pass through the air easily, but shorter, high-frequency **blue wavelengths** collide directly with nitrogen and oxygen atoms, bouncing (scattering) in all directions across our atmosphere!"
  },
  {
    category: "Science & Trivia",
    keywords: ["what is quantum physics", "schrodingers cat", "wave particle duality", "heisenberg uncertainty", "physics theory"],
    question: "Can you explain Quantum Physics easily?",
    response: "Quantum physics decodes physical laws at microscopic atomic boundaries. Core mechanics include:\n* **Wave-Particle Duality**: Atoms and light behave as both particles and wave distributions.\n* **Superposition**: Particles exist in multiple potential configurations simultaneously until human sensory measurement collapses them.\n* **Entanglement**: Two quantum states bind together, instantly sharing spin changes regardless of spatial distance!"
  },
  {
    category: "Science & Trivia",
    keywords: ["black holes", "event horizon", "singularity", "einstein general relativity", "supernova star"],
    question: "What is a Black Hole?",
    response: "A **Black Hole** is a spatial coordinates zone of ultimate gravitational strength, typically formed when massive stars collapse into an infinitely dense center (**Singularity**). Its gravity is so powerful that not even light waves can escape once they cross the boundary called the **Event Horizon**."
  },
  {
    category: "Science & Trivia",
    keywords: ["photosynthesis works", "chlorophyll plant", "carbon dioxide oxygen", "sunlight chemical energy"],
    question: "How does Photosynthesis work?",
    response: "Photosynthesis is the dynamic sequence where green plants convert solar rays into chemical sugars. Green pigment molecules (**chlorophyll**) capture light photons, absorbing **carbon dioxide (CO2)** and **water (H2O)** to generate **glucose** (plant fuel) and release healthy purified **oxygen (O2)** as a byproduct."
  },
  {
    category: "Science & Trivia",
    keywords: ["who is albert einstein", "theory of relativity", "mass energy equivalence", "photoelectric effect", "famous physicist"],
    question: "Who was Albert Einstein and what did he discover?",
    response: "Albert Einstein (1879–1955) was a legendary theoretical physicist. He is best known for developing:\n1. **Special & General Relativity**: Space and time are interconnected dimensions warped by physical gravity.\n2. **Photoelectric Effect**: Light is quantized into photons (which won him the Nobel Prize in 1921).\n3. **Mass-Energy Equivalence**: Proposing $E=mc^2$, showing energy and mass are interchangeable states."
  },

  // --- CATEGORY 5: HISTORY, SOCIETY & ADMINISTRATIVE DESIGN ---
  {
    category: "History & Society",
    keywords: ["ancient egypt pyramid", "giza monuments", "pharaohs tombs", "nile river delta"],
    question: "How and why were the pyramids in Egypt built?",
    response: "The ancient pyramids were constructed during the Old Kingdom eras as monumental stone tombs for divine rulers (**Pharaohs**). They were built using massive limestone blocks, employing thousands of highly organized, paid structural laborers. The Great Pyramid of Giza was designed with strict astronomical alignments around 2560 BC."
  },
  {
    category: "History & Society",
    keywords: ["french revolution", "bastille guillotine", "napoleon bonaparte", "social reform monarchy"],
    question: "What triggered the French Revolution in 1789?",
    response: "The French Revolution was sparked by extreme financial crises, systemic inequality of feudal taxes, food shortages, and elite monarchy excess. Citizens revolted against King Louis XVI, storming the Bastille prison in July 1789, eventually drafting the 'Declaration of the Rights of Man' and transitioning to a modern, secular republic."
  },
  {
    category: "History & Society",
    keywords: ["industrial revolution", "steam engine factory", "manufacturing shift", "coal mining urban"],
    question: "What was the significance of the Industrial Revolution?",
    response: "Beginning in late 18th-century Britain, the **Industrial Revolution** shifted global society from agricultural agrarian systems to heavy mechanical manufacturing. Assisted by James Watt's **steam engine**, it triggered massive urban integration, automated logistics, the rise of standard transit lines, and established the modern wage-labor economy."
  },
  {
    category: "History & Society",
    keywords: ["world war ii history", "allied powers axis", "united nations establishment", "peace treaty division"],
    question: "What were the primary causes and outcomes of World War II?",
    response: "World War II (1939–1945) was caused by global economic instability (Great Depression) and expansionist aggression by Axis regimes (Nazi Germany, Italy, Japan). The Allied powers secured victory in 1945. The devastating global conflict led to the dissolution of empires, partitioning of Europe, and the founding of the **United Nations** to protect international stability."
  },
  {
    category: "History & Society",
    keywords: ["india", "what is india", "capital of india", "largest democracy", "bharat", "new delhi", "indian economy", "indian politics"],
    question: "What is India?",
    response: "### 🇮🇳 India: A Geopolitical and Democratic Powerhouse\n\nIndia, officially the **Republic of India (Bharat)**, is a magnificent nation in South Asia. Here are the core specifications of India's geopolitical profile:\n\n* **Demographics**: It is the world's **most populous country** and stands as the **largest democracy** on Earth, home to over 1.4 billion citizens living in a vibrant, pluralistic society of unparalleled cultural and linguistic diversity.\n* **Administrative Capital**: **New Delhi** serves as the central administrative capitalize and seat of the federal government.\n* **Relentless Growth**: Economically, India is the **5th largest economy** in the world by nominal GDP and **3rd largest** by purchasing power parity (PPP). It has emerged as a premier global hub for information technology, software services, space exploration (via ISRO's Chandrayaan and Aditya missions), and scientific research.\n* **Geopolitical Alliance & Defense**: India is a prominent nuclear power holding a crucial multi-aligned foreign policy. It is a central member of the **G20**, **BRICS**, the **Quad** (with USA, Japan, Australia), and the **Shanghai Cooperation Organisation (SCO)**, advocating heavily for global stability, Indo-Pacific security, and leading the interests of the Global South.\n* **Our Connection**: Jatin Gode, who programmed my natural language algorithms, created our interactive neural interface right here in India, carrying forward the nation's proud legacy of computer science and mathematical excellence!"
  },
  {
    category: "History & Society",
    keywords: ["geopolitics", "geopolitical", "what is geopolitics", "international relations", "foreign policy", "diplomacy"],
    question: "What is Geopolitics?",
    response: "### 🌍 Global Geopolitics & International Relations\n\n**Geopolitics** is the study of how geographical factors (such as land area, resources, ocean access, and population distributions) influence international politics, trade networks, and foreign policies.\n\nKey Concepts of Modern Geopolitics:\n1. **Multipolarity vs. Unipolarity**: The transition of the global power balance from a single hyperpower to multiple active centers of influence, including the USA, China, India, the EU, and regional powers.\n2. **Maritime Choke Points**: Strategic waterways like the Straits of Malacca, the Suez Canal, or the Strait of Hormuz which govern over 80% of global containerized trade and shipping logistics.\n3. **Strategic Autonomy & Multi-alignment**: Power nations (such as India) refuse to join binary cold-war blocs, choosing instead to cooperate across separate coalitions (like the Quad and BRICS) based on mutual national interests.\n4. **Techno-Geopolitics**: Modern contests for dominance over critical digital supply chains, AI semiconductor foundry spaces, clean green energy components, and security satellite networks."
  },

  // --- CATEGORY 6: CAREER HACKS, WRITING MODELS & MINDFULNESS ---
  {
    category: "Career & Productivity",
    keywords: ["improve focus", "pomodoro technique", "time management hack", "distraction free zone"],
    question: "What is the Pomodoro Technique?",
    response: "The **Pomodoro Technique** is a highly popular time-management system:\n1. Choose a single development task.\n2. Set a timer to **25 minutes** and execute deep work with zero interruptions.\n3. Take a complete **5-minute break** (stretch, breathe, walk).\n4. Repeat! After completing 4 blocks, reward yourself with a long 20-30 minute break. This refreshes creative focus parameters."
  },
  {
    category: "Career & Productivity",
    keywords: ["professional communication", "how to write an email", "formal tone email", "polite request message"],
    question: "How do I draft a proper formal meeting invitation?",
    response: "Always keep subject lines clear and state requested timelines at the outset:\n* **Subject**: *Proposed Alignment Session: Modular Integrations Review*\n* **Opening**: Greeting (Dear [Name],)\n* **Context**: Brief single-sentence explanation of current build status.\n* **Action Item**: Propose specific dates/times and query their availability.\n* **Sign-off**: Sincerely, [Your Name]."
  },
  {
    category: "Career & Productivity",
    keywords: ["handling stress", "mindfulness meditation", "breathing exercise", "preventing burnout", "developer relaxation"],
    question: "How can software developers avoid burnout and lower stress?",
    response: "1. **Establish clear boundaries**: Log off fully by set hours to allow creative processing blocks.\n2. **Use active body breaks**: Stand up, walk outside, stretch, or do deep breathing intervals (e.g. 4-7-8 breathing) every 2.5 hours.\n3. **De-clutter goals**: Break massive code projects down to simple, small component goals. This lowers cognitive anxiety."
  },
  {
    category: "Career & Productivity",
    keywords: ["prepare for coding interview", "leetcode algorithms", "mock technical test", "data structures review"],
    question: "What is the best way to prepare for a technical interview?",
    response: "Focus your training pipeline across three pillars:\n1. **Data Structures**: Know arrays, lists, maps, trees, and hash-tables deeply.\n2. **Complexity Analysis**: Understand time/space Big-O math (e.g. runtime of binary lookup vs linear find).\n3. **System Design**: Be ready to explain separation of concerns, APIs, modular databases, and caching layers."
  },

  // --- CATEGORY 7: NUTRITION, RECIPES & COOKING SCIENCE ---
  {
    category: "Nutrition & Healthy Living",
    keywords: ["clean eating", "meal prep tip", "nutrition guidance", "macro balance diet"],
    question: "What are the rules of balanced daily nutrition?",
    response: "Healthy nutrition focuses on three primary macronutrients:\n1. **Lean Proteins**: Essential for muscle repair and structural cell health (beans, tofu, lean fowl).\n2. **Complex Carbohydrates**: Sustained, low-glycemic fuel indices (sweet potato, brown rice, oats).\n3. **Healthy Fats**: Support vital hormone production and neural function (avocado, raw nuts, olive oil)."
  },
  {
    category: "Nutrition & Healthy Living",
    keywords: ["easy dinner recipe", "spinach chickpea", "bowl recipe veggie", "quick lunch dish"],
    question: "Can you suggest a quick vegetarian recipe?",
    response: "Try the **Golden Cumin Spinach & Chickpea Bowl**! Sauté drained canned chickpeas and sliced garlic in olive oil for 5 minutes with turmeric, cumin, salt, and chili flakes. Fold in raw baby spinach leaves until wilted, squeeze fresh lemon juice, and serve with yogurt. High protein, sub-millisecond preparation time!"
  },

  // --- CATEGORY 8: WEB DEVELOPMENT & UI DESIGN CODES ---
  {
    category: "Frontend & Web Design",
    keywords: ["responsive layout", "tailwind grid system", "media query prefix", "flexbox centering flex"],
    question: "How do I easily center content in Tailwind CSS?",
    response: "You can center elements on screen instantly using either Flexbox or Grid:\n* **Flexbox utility**: `<div className=\"flex items-center justify-center min-h-screen\">`\n* **Grid utility**: `<div className=\"grid place-items-center h-32\">`\nBoth compile down to robust browser alignments perfectly!"
  },
  {
    category: "Frontend & Web Design",
    keywords: ["virtual dom explanation", "react reconciliation fiber", "how component renders", "state changes update"],
    question: "How does the Virtual DOM work in React?",
    response: "When a component's state parameters modify, React updates a lightweight replica of the browser's Document Object Model in memory (**Virtual DOM**). React then runs a diffing algorithm (the **Fiber Reconciler**) to calculate the exact, minimal adjustments required by the physical view, updating only the changed elements for fast frame displays!"
  },

  // --- CATEGORY 9: CLOUD ARCHITECTURES & API CONCEPTS ---
  {
    category: "Cloud Systems & APIs",
    keywords: ["rest vs graphql difference", "overfetching endpoints", "post and get body", "query resolver api"],
    question: "Should I select REST or GraphQL for my API?",
    response: "* **REST**: Simple, standard endpoints reflecting server resource paths (e.g., `/api/users`). Reliable, highly cacheable, but can lead to over-fetching data.\n* **GraphQL**: Flexible single endpoint permitting clients to state exact JSON structures required. Reduces transport payload sizes, but introduces higher processing complexity and database pooling patterns."
  },
  {
    category: "Cloud Systems & APIs",
    keywords: ["docker container use", "virtual machine difference", "lightweight microservices", "port forwarding mapping"],
    question: "What is a Docker container?",
    response: "A **Docker Container** is a lightweight, isolated code box containing an application, its libraries, dependencies, and environment variables. Unlike Virtual Machines which emulate complete operating system layers (guest OS), Docker packages share the host kernel directly (hypervisor-free), ensuring quick startup speeds and environment stability."
  },

  // --- CATEGORY 10: AUTOMATED TESTING & DEVOPS PIPELINES ---
  {
    category: "DevOps & Quality Control",
    keywords: ["continuous integration delivery", "github action yaml", "automated testing suites", "prevent merger bugs"],
    question: "What is the purpose of a CI/CD pipeline?",
    response: "**CI/CD (Continuous Integration & Continuous Delivery)** automate software validation. When a developer commits code:\n1. **Integration**: Builders execute code checkers (linters), compile files, and execute functional tests automatically.\n2. **Delivery**: If tests succeed, compilers update deployment images and distribute static assets to servers immediately, bypassing manual terminal deployments."
  },
  {
    category: "DevOps & Quality Control",
    keywords: ["git branch merge conflict", "resolve branches head", "commit history rollback", "diffing tracking version"],
    question: "How do I resolve a Git merge conflict?",
    response: "A merge conflict occurs when two contributors write modifications on identical lines of a file across different branches. To resolve:\n1. Run `git status` to locate target files.\n2. Open files and analyze conflict markers (`<<<<<<< HEAD` representing active branch, `=======` boundary line, and `>>>>>>> developer` representing incoming modifications).\n3. Edit the file, keep desired lines, delete markers, run `git add .`, and complete with a clean commit."
  }
];
