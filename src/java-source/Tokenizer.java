/**
 * Tokenizer.java
 * A Java-based lexical analyzer for Natural Language Processing (NLP).
 * Handles word splitting, case folding, punctuation removal, and stop-word filtering.
 */

package nlp;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class Tokenizer {
    
    // Standard English stop words to filter out noisy terms
    private static final Set<String> STOP_WORDS = new HashSet<>(Arrays.asList(
        "i", "me", "my", "myself", "we", "our", "ours", "ourselves", "you", "your", "yours", 
        "yourself", "yourselves", "he", "him", "his", "himself", "she", "her", "hers", 
        "herself", "it", "its", "itself", "they", "them", "their", "theirs", "themselves", 
        "what", "which", "who", "whom", "this", "that", "these", "those", "am", "is", "are", 
        "was", "were", "be", "been", "being", "have", "has", "had", "having", "do", "does", 
        "did", "doing", "a", "an", "the", "and", "but", "if", "or", "because", "as", "until", 
        "while", "of", "at", "by", "for", "with", "about", "against", "between", "into", 
        "through", "during", "before", "after", "above", "below", "to", "from", "up", "down", 
        "in", "out", "on", "off", "over", "under", "again", "further", "then", "once"
    ));

    /**
     * Splits text into lowercase alphanumeric tokens.
     */
    public static List<String> tokenize(String text) {
        if (text == null || text.trim().isEmpty()) {
            return new ArrayList<>();
        }
        
        // Lowercase normalization
        String normalized = text.toLowerCase();
        
        // Remove punctuation and clean spacing
        String cleaned = normalized.replaceAll("[^a-zA-Z0-9\\s]", " ");
        
        // Split by whitespace
        String[] rawTokens = cleaned.split("\\s+");
        
        List<String> list = new ArrayList<>();
        for (String token : rawTokens) {
            if (!token.isEmpty()) {
                list.add(token);
            }
        }
        return list;
    }

    /**
     * Filters out common stop words from a list of tokens to focus on rich terms.
     */
    public static List<String> removeStopWords(List<String> tokens) {
        List<String> filtered = new ArrayList<>();
        for (String token : tokens) {
            if (!STOP_WORDS.contains(token)) {
                filtered.add(token);
            }
        }
        return filtered;
    }

    /**
     * Performs lightweight stemming (simplifies plural nouns, 'ing' verbs, etc.)
     */
    public static String stem(String word) {
        if (word == null || word.length() <= 2) {
            return word;
        }
        String stemmed = word;
        if (stemmed.endsWith("ing")) {
            stemmed = stemmed.substring(0, stemmed.length() - 3);
        } else if (stemmed.endsWith("ed")) {
            stemmed = stemmed.substring(0, stemmed.length() - 2);
        } else if (stemmed.endsWith("s") && !stemmed.endsWith("ss") && !stemmed.endsWith("us")) {
            stemmed = stemmed.substring(0, stemmed.length() - 1);
        }
        return stemmed;
    }
}
