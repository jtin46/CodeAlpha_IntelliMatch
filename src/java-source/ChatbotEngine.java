/**
 * ChatbotEngine.java
 * High-performance Natural Language Processing engine utilizing Cosine Similarity 
 * over Word Frequency Vectors to match user prompts with the closest FAQ knowledge intent.
 */

package nlp;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class ChatbotEngine {

    private static final double SIMILARITY_THRESHOLD = 0.25;

    public static class NLPAnalysisResult {
        public String matchedPrompt;
        public String response;
        public double confidence;
        public List<String> queryTokens;
        public List<String> filteredTokens;
        public Map<String, Integer> termVector;

        public NLPAnalysisResult(String matchedPrompt, String response, double confidence, 
                                 List<String> queryTokens, List<String> filteredTokens, Map<String, Integer> termVector) {
            this.matchedPrompt = matchedPrompt;
            this.response = response;
            this.confidence = confidence;
            this.queryTokens = queryTokens;
            this.filteredTokens = filteredTokens;
            this.termVector = termVector;
        }
    }

    /**
     * Finds the best-matching FAQ entry from the database by computing Cosine Similarity
     * between the user query and training entry questions.
     */
    public static NLPAnalysisResult processQuery(String userQuery) {
        // Step 1: Lexical Analysis & Tokenization
        List<String> rawTokens = Tokenizer.tokenize(userQuery);
        List<String> filteredTokens = Tokenizer.removeStopWords(rawTokens);
        
        // Stem each token to find canonical bases
        for (int i = 0; i < filteredTokens.size(); i++) {
            filteredTokens.set(i, Tokenizer.stem(filteredTokens.get(i)));
        }

        // Build frequency vector for user query
        Map<String, Integer> queryVector = buildFrequencyVector(filteredTokens);

        // Track the single best matching FAQ pattern
        FAQDatabase.FAQEntry bestEntry = null;
        String bestPattern = null;
        double maxSimilarity = 0.0;

        // Iterate through all categories and training patterns
        for (FAQDatabase.FAQEntry entry : FAQDatabase.getEntries()) {
            for (String pattern : entry.patterns) {
                // Tokenize & stem the training query
                List<String> patternTokens = Tokenizer.tokenize(pattern);
                List<String> patternFiltered = Tokenizer.removeStopWords(patternTokens);
                for (int i = 0; i < patternFiltered.size(); i++) {
                    patternFiltered.set(i, Tokenizer.stem(patternFiltered.get(i)));
                }

                // Vector match
                Map<String, Integer> patternVector = buildFrequencyVector(patternFiltered);
                double score = computeCosineSimilarity(queryVector, patternVector);

                if (score > maxSimilarity) {
                    maxSimilarity = score;
                    bestEntry = entry;
                    bestPattern = pattern;
                }
            }
        }

        // Response selection based on threshold validation
        String responseText;
        String matchName;
        if (maxSimilarity >= SIMILARITY_THRESHOLD && bestEntry != null) {
            responseText = bestEntry.response;
            matchName = bestPattern + " (Category: " + bestEntry.category + ")";
        } else {
            responseText = "I'm sorry, I could not find a clear match in my local FAQ records. " +
                           "Please rephrase your query (for example: try asking about 'billing' or 'how to install') " +
                           "or write a custom keyword, and I will parse it using Java NLP Vector matching models.";
            matchName = "None (Under Sim Threshold " + SIMILARITY_THRESHOLD + ")";
        }

        return new NLPAnalysisResult(
            matchName,
            responseText,
            maxSimilarity,
            rawTokens,
            filteredTokens,
            queryVector
        );
    }

    /**
     * Builds word frequency vectors of tokenized text.
     */
    private static Map<String, Integer> buildFrequencyVector(List<String> tokens) {
        Map<String, Integer> vector = new HashMap<>();
        for (String t : tokens) {
            vector.put(t, vector.getOrDefault(t, 0) + 1);
        }
        return vector;
    }

    /**
     * Computes the Cosine Similarity between two term frequency mappings.
     * Formula: cos(A, B) = (A . B) / (||A|| * ||B||)
     */
    private static double computeCosineSimilarity(Map<String, Integer> queryVec, Map<String, Integer> patternVec) {
        if (queryVec.isEmpty() || patternVec.isEmpty()) {
            return 0.0;
        }

        double dotProduct = 0.0;
        double magnitudeQuery = 0.0;
        double magnitudePattern = 0.0;

        // 1. Calculate Dot Product across common terms
        for (String term : queryVec.keySet()) {
            if (patternVec.containsKey(term)) {
                dotProduct += queryVec.get(term) * patternVec.get(term);
            }
        }

        // 2. Magnitude of Vector A (Query)
        for (int value : queryVec.values()) {
            magnitudeQuery += Math.pow(value, 2);
        }
        magnitudeQuery = Math.sqrt(magnitudeQuery);

        // 3. Magnitude of Vector B (Pattern)
        for (int value : patternVec.values()) {
            magnitudePattern += Math.pow(value, 2);
        }
        magnitudePattern = Math.sqrt(magnitudePattern);

        if (magnitudeQuery == 0.0 || magnitudePattern == 0.0) {
            return 0.0;
        }

        return dotProduct / (magnitudeQuery * magnitudePattern);
    }
}
