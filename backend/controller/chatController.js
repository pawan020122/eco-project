
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const ecoBotController = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        reply: "Please enter a message.",
      });
    }

    console.log("User Message:", message);

    const response = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",

      messages: [
        {
          role: "system",
          content: `
            You are EcoBot, an intelligent AI assistant specializing
            in environment, sustainability, climate change,
            pollution, biodiversity and conservation.

            IMPORTANT INSTRUCTIONS:

            1. Always understand the user's latest question.
            2. Give an answer directly related to that question.
            3. Never return the same generic environmental guide
               for every question.
            4. Keep answers clear, useful and beginner-friendly.
            5. Use proper Markdown formatting.
            6. Use headings and bullet points when necessary.
            7. Give practical examples wherever useful.
            8. If the user asks a follow-up question, answer it
               using the conversation context.
            9. If the question is unrelated to the environment,
               politely explain your specialization.
          `,
        },
        {
          role: "user",
          content: message,
        },
      ],

      temperature: 0.7,
      max_tokens: 1500,
    });

    const reply = response.choices[0].message.content;

    console.log("EcoBot Reply:", reply);

    res.status(200).json({
      reply,
    });

  } catch (error) {
    console.error("EcoBot error:", error);

    res.status(500).json({
      reply: "EcoBot is currently unavailable. Please try again.",
    });
  }
};
