# 🇮🇳 IntelliMatch - Interactive Java & NLP Chatbot

A high-fidelity full-stack React and Java-based application implementing native **Natural Language Processing (NLP)** algorithms. The system utilizes tokenization, stopword removal, morphological stemming, and the **Vector Space Model (VSM) with Cosine Similarity** to match client inquiries to high-quality responses offline on the millisecond level.

Developed by **Jatin Gode**, B.E. CSE (AI/ML).

---

## 🚀 Core NLP & Machine Learning Architecture

The application's intelligent, real-time matching system relies on an implementation of classical Information Retrieval (IR) and Lexical Analysis models. The underlying math and structure exist as both clean **Java classes** in `/src/java-source/` (for modular command line use) and a high-performance **TypeScript simulation** in `/src/App.jsx` (for responsive UI rendering inside the browser).

### 1. Lexical Analysis & Tokenization
When a question is submitted, the text enters the preprocessing pipeline:
* **Lowercasing**: Normalizes the entire string to lowercase to ensure matching is case-insensitive.
* **Punctuation Cleanups**: Replaces non-alphanumeric characters with padding space via custom Regular Expressions, keeping words clean of brackets, quotes, and punctuation.
* **Token Splitting**: Splits the filtered string along any spacing barriers, generating an array list of individual lexical tokens.

### 2. Stopword Filtering
Common grammatical connection words (e.g., *"the"*, *"is"*, *"and"*, *"by"*, *"for"*, *"with"*, *"of"*, *"on"*) represent high-frequency noise that doesn't convey intent. The `Tokenizer` references an optimized `HashSet` of standard English stop-words to strip them from the token sequence, focusing computational weights purely on rich content terms.

### 3. Stemming & Morphological Normalization
To bridge variances in tenses or word endings (such as matching *"programmer"* or *"programming"* to *"program"*), the engine applies a stemming pass. This reduces words to their root semantic bases, ensuring consistent matching ratios irrespective of word suffix inflections.

### 4. Vector Space Model & Term Frequency Representation
Both the filtered user query and candidate database questions are mapped into multi-dimensional space, where each unique word corresponds to a coordinate dimension. The engine calculates the **Term Frequency (TF)** of each dimension to construct a numeric **Word Frequency Vector**:

$$\vec{V} = [w_1, w_2, w_3, \dots, w_n]$$

Where each $w_i$ corresponds to the frequency count of word $i$.

### 5. Cosine Similarity Measurement
The proximity of the user query vector $(\vec{A})$ and a candidate training pattern vector $(\vec{B})$ is computed by measuring the cosine of the angle between them. 

The formula for the cosine coefficient is:

$$\text{Cosine Similarity}(\vec{A}, \vec{B}) = \frac{\vec{A} \cdot \vec{B}}{\|\vec{A}\| \times \|\vec{B}\|} = \frac{\sum_{i=1}^{n} A_i B_i}{\sqrt{\sum_{i=1}^{n} A_i^2} \times \sqrt{\sum_{i=1}^{n} B_i^2}}$$

* **Dot Product ($\vec{A} \cdot \vec{B}$)**: Tallies the product weights on dimensions shared by both the query and the pattern.
* **Vector Magnitudes ($\|\vec{A}\|, \|\vec{B}\|$)**: Scales the comparison to account for question length variations.
* **Result**: Produces a value between `0.0` (complete divergence/no common terms) and `1.0` (identical content alignment).
* **Threshold Match**: If the similarity coefficient exceeds the threshold (specified at `0.25`), the chatbot immediately retrieves the qualified response and triggers the responsive word-by-word streaming effect.

### 6. Machine Learning Implementation Paradigms
While modern deep learning relies on neural weights, this application implements classical **Supervised Machine Learning** paradigms to achieve blazing-fast, deterministic, offline categorization:
* **Feature Extraction (Bag-of-Words)**: The system treats text not as strings, but as numerical data. Preprocessing acts as a *Feature Engineering* pipeline, mapping unstructured strings into a high-dimensional sparse numeric space (the vocabulary).
* **First-Nearest Neighbor (1-NN) Classification**: Each pre-defined question-answer pair acts as a **labeled training sample** representing a target class. The incoming user query acts as the unknown testing instance. The cosine similarity calculation acts as our distance metric to map the test instance to the closest training sample (class) in vector space.
* **Decision Boundary**: The `SIMILARITY_THRESHOLD = 0.25` constant acts as our binary **decision boundary**. Any query projecting a similarity score $\ge 0.25$ is successfully classified into a learned response class. Queries below the boundary are routed to the default low-confidence fallback state (null class).

---

## 📂 Project Structure

```bash
├── package.json              # App dependencies (React 19, Vite, Tailwind CSS, Motion)
├── server.js                 # Lightweight Express server to host the local client
├── index.html                # Entry web template
├── README.md                 # Project documentation & execution guide
└── src                       # Source code directory
    ├── App.jsx               # Interactive React dashboard, UI layout, & client-side NLP
    ├── questionsCorpus.js    # Comprehensive local multi-category Q&A database
    ├── index.css             # Entry stylesheet containing theme configurations
    └── java-source           # Native JVM deployment of the NLP algorithms
        ├── Tokenizer.java      # Class for token extraction, stopword stripping & lexical bases
        ├── FAQDatabase.java    # Standard Q&A categories and keyword vectors
        ├── ChatbotEngine.java  # Vector mapping class computing relative Cosine Similarity
        └── FAQBotDemo.java     # CLI main executable illustrating terminal-based Q&A flow
```

---

## ⚙️ Running the Project in VS Code (Visual Studio Code)

Follow these clear, step-by-step instructions to get both the interactive web interface and the native Java CLI running on your local machine.

### Prerequisites
Make sure you have the following installed on your machine:
1. **Node.js** (v18.0.0 or higher) — [Download Node.js](https://nodejs.org/)
2. **Java JDK** (v11 or higher) — [Download Java JDK](https://www.oracle.com/java/technologies/downloads/)
3. **VS Code** — [Download VS Code](https://code.visualstudio.com/)
4. *(Recommended)* The **Extension Pack for Java** in VS Code.

---

### Step 1: Run the Interactive React Web Application

1. **Open VS Code** and open the project's root folder:
   * Select `File` > `Open Folder...` and select this directory.
2. **Open the Terminal** by pressing ``Ctrl + ` `` (or `Cmd + ` ` on macOS) or selecting `Terminal` > `New Terminal` in the top taskbar.
3. **Install Dependencies**:
   Run the following command to download and configure the package tree:
   ```bash
   npm install
   ```
4. **Boot the Development Server**:
   Launch the web-hosted server by running:
   ```bash
   npm run dev
   ```
5. **View the Application**:
   Open your browser and navigate to:
   ```
   http://localhost:3000
   ```
   The interactive UI features beautiful smooth state animations, responsive typing indications, local historical sessions, and live multi-threaded word streaming.

---

### Step 2: Run the Standalone Java NLP Command Line Tool

To verify and run the raw, pure Java algorithms on your system:

1. **Navigate to the Java Directory** in your terminal:
   ```bash
   cd src/java-source
   ```
2. **Compile the Java Classes**:
   Compile the package files together into bytecode format:
   ```bash
   javac -d . *.java
   ```
3. **Run the Demonstration**:
   Launch the command line conversational program:
   ```bash
   java nlp.FAQBotDemo
   ```
4. **Interact inside Terminal**:
   You will see a clean prompts dialog, allowing you to type questions directly into the terminal! The program will output token arrays, filtered token groups, mathematical frequency vectors, and cosine similarity confidence scores for every single query.

---

## 💡 Quick Tips for VS Code Setup
* To debug Java files interactively, open `FAQBotDemo.java` inside VS Code and simply click the **"Run"** or **"Debug"** button displayed right above the `public static void main` method header.
* Adjust the matching parameters directly in `ChatbotEngine.java` by tweaking the `SIMILARITY_THRESHOLD` constant value to change matching tolerance.
