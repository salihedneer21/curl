import OpenAI from "openai";

const SYSTEM_PROMPT =
  "you are a compilor design lab assistant and high level coding agent btech india";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  if (req.method !== "GET") {
    res.status(405).json({
      error:
        "Method not allowed. Provide the prompt via GET /api/chat?message=...",
    });
    return;
  }

  if (!process.env.OPENAI_API_KEY) {
    res.status(500).json({
      error: "Missing OPENAI_API_KEY environment variable.",
    });
    return;
  }

  const rawMessage = req.query?.message;
  const message =
    Array.isArray(rawMessage) && rawMessage.length > 0
      ? rawMessage[0]
      : rawMessage;

  if (!message || typeof message !== "string") {
    res.status(400).json({
      error:
        "Query string must include a string `message`, e.g. /api/chat?message=Hello",
    });
    return;
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: message },
      ],
    });

    const reply = completion.choices?.[0]?.message?.content ?? "";

    res.status(200).json({
      reply,
      model: completion.model,
    });
  } catch (error) {
    console.error("OpenAI request failed", error);
    res.status(500).json({
      error: "Failed to fetch completion from OpenAI.",
      detail: error.message ?? error.toString(),
    });
  }
}
