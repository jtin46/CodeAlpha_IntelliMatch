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


### 5. Machine Learning Implementation Paradigms
While modern deep learning relies on neural weights, this application implements classical **Supervised Machine Learning** paradigms to achieve blazing-fast, deterministic, offline categorization:
* **Feature Extraction (Bag-of-Words)**: The system treats text not as strings, but as numerical data. Preprocessing acts as a *Feature Engineering* pipeline, mapping unstructured strings into a high-dimensional sparse numeric space (the vocabulary).
* **First-Nearest Neighbor (1-NN) Classification**: Each pre-defined question-answer pair acts as a **labeled training sample** representing a target class. The incoming user query acts as the unknown testing instance. The cosine similarity calculation acts as our distance metric to map the test instance to the closest training sample (class) in vector space.
* **Decision Boundary**: The `SIMILARITY_THRESHOLD = 0.25` constant acts as our binary **decision boundary**. Any query projecting a similarity score $\ge 0.25$ is successfully classified into a learned response class. Queries below the boundary are routed to the default low-confidence fallback state (null class).



## ⚙️ Running the Project in VS Code (Visual Studio Code)

Follow these clear, step-by-step instructions to get both the interactive web interface and the native Java CLI running on your local machine.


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


