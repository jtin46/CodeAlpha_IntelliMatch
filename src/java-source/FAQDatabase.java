/**
 * FAQDatabase.java
 * High-quality structured corpus containing training questions, intent patterns, 
 * and conversational answers. This database represents the chatbot's trained knowledge.
 */

package nlp;

import java.util.ArrayList;
import java.util.List;

public class FAQDatabase {

    public static class FAQEntry {
        public String category;
        public String[] patterns;
        public String response;

        public FAQEntry(String category, String[] patterns, String response) {
            this.category = category;
            this.patterns = patterns;
            this.response = response;
        }
    }

    private static final List<FAQEntry> ENTRIES = new ArrayList<>();

    static {
        // Greet & Welcome category
        ENTRIES.add(new FAQEntry(
            "Greeting",
            new String[]{
                "hello", "hi", "hey there", "greetings", "is anyone there", "good day"
            },
            "Hello! I am your Java NLP Chatbot. How can I help you today? You can ask me about refunds, setups, pricing, or custom queries!"
        ));

        // Pricing category
        ENTRIES.add(new FAQEntry(
            "Pricing",
            new String[]{
                "how much does it cost", "pricing plans", "what is the price", "do you have a free trial", "subscription cost", "is there a free version"
            },
            "We offer three modular subscription plans: Developer (Free, limited API calls), Pro ($19/mo, standard operations + 24/7 priority), and Enterprise ($89/mo, unlimited data ingestion and customized SLAS)."
        ));

        // Refund policy category
        ENTRIES.add(new FAQEntry(
            "Refunds",
            new String[]{
                "can i get a refund", "refund policy", "how to request money back", "return policy", "chargeback policy"
            },
            "Yes, we offer a full, hassle-free 14-day refund policy. If you are unsatisfied with our platform, navigate to Billing > History in your dashboard and click 'Request Refund', or shoot us an email if you need assistance."
        ));

        // App installation & Setup category
        ENTRIES.add(new FAQEntry(
            "Setup",
            new String[]{
                "how to install the app", "setup guide", "configuration setup", "how to run java chatbot", "how to integrate"
            },
            "To get started, clone the repository, ensure JDK 21+ is installed, and run 'javac FAQBotDemo.java && java FAQBotDemo' to boot the CLI terminal interface. For Web integration, use our lightweight REST endpoint `/api/v1/chat`."
        ));

        // Capabilities and specs of the chatbot
        ENTRIES.add(new FAQEntry(
            "Abilities",
            new String[]{
                "what can you do", "explain your features", "who are you", "are you ai", "is this standard chatbot"
            },
            "I am a Java-based NLP chatbot. I utilize custom tokenization, stop-word removal, keyword weighting, and Cosine Similarity models to match your conversational input with pre-trained FAQ intents."
        ));

        // Contact info category
        ENTRIES.add(new FAQEntry(
            "Contact",
            new String[]{
                "contact support", "where is your email", "customer care phone number", "speak to a human", "talk to human"
            },
            "You can reach our dedicated human support team 24/7 at support@javanlpbot.io, or dial +1-800-555-JAVA for phone assistance during normal eastern hours."
        ));
    }

    /**
     * Retrieves all pre-trained FAQ categories and entries.
     */
    public static List<FAQEntry> getEntries() {
        return ENTRIES;
    }

    /**
     * Adds a new training category/response dynamically.
     */
    public static void addEntry(String category, String[] patterns, String response) {
        ENTRIES.add(new FAQEntry(category, patterns, response));
    }
}
