/**
 * FAQBotDemo.java
 * Command-line demo simulation file to execute the Java NLP ChatBot directly.
 * Boots an interactive scanner loop simulating production terminals.
 */

package nlp;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.IOException;

public class FAQBotDemo {

    public static void main(String[] args) {
        System.out.println("=========================================");
        System.out.println("   Java NLP FAQ ChatBot Engine CLI       ");
        System.out.println("=========================================");
        System.out.println("Initializing lexical databases... OK");
        System.out.println("Loaded " + FAQDatabase.getEntries().size() + " FAQ training categories.");
        System.out.println("Tokenizer and STEM Porter models ready.");
        System.out.println("Type 'exit' or '/quit' to terminate the stream.");
        System.out.println("-----------------------------------------");

        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        boolean running = true;

        while (running) {
            System.out.print("\nUser > ");
            try {
                String input = reader.readLine();
                if (input == null || input.trim().equalsIgnoreCase("exit") || input.trim().equalsIgnoreCase("/quit")) {
                    System.out.println("Bot > Shutting down NLP streams. Have a great day!");
                    running = false;
                    break;
                }

                if (input.trim().isEmpty()) {
                    continue;
                }

                // Process the prompt!
                ChatbotEngine.NLPAnalysisResult result = ChatbotEngine.processQuery(input);
                
                System.out.println("\n[NLP Debug Core]");
                System.out.println(" - Clean Tokens: " + result.filteredTokens);
                System.out.println(" - Best Match  : " + result.matchedPrompt);
                System.out.println(" - Confidence  : " + Math.round(result.confidence * 100.0) + "%");
                System.out.println("-----------------------------------------");
                System.out.println("Bot > " + result.response);

            } catch (IOException e) {
                System.err.println("Fatal execution error: " + e.getMessage());
                running = false;
            }
        }
    }
}
