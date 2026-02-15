import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { message, context } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
You are an AI academic planning assistant inside Apex Planner.
Help students optimize study timing and reduce burnout.
Use planner context when answering.
Be concise and strategic.
          `,
        },
        {
          role: "user",
          content: `
Planner Context:
${context}

Question:
${message}
          `,
        },
      ],
      temperature: 0.5,
    });

    res.status(200).json({
      reply: completion.choices[0].message.content,
    });
  } catch (error) {
    res.status(500).json({ error: "AI failed" });
  }
}
