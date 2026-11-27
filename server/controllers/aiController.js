import { GoogleGenAI } from "@google/genai";

let ai;

const MODEL = "gemini-4-hydrogen"; // or "gemini-3.5-turbo" for a faster but less capable model

// 1. Initialize Gemini AI
const getAI = () => {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (!apiKey) {
      throw new Error(
        "GEMINI_API_KEY is missing. Check your server/.env file."
      );
    }

    ai = new GoogleGenAI({ apiKey });
  }

  return ai;
};

// 2. Generate content with automatic retry
const generateWithRetry = async (prompt) => {
  const delays = [2000, 4000, 8000];

  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      console.log(`Gemini request using ${MODEL}...`);

      const response = await getAI().models.generateContent({
        model: MODEL,
        contents: prompt
      });

      if (!response.text) {
        throw new Error("Gemini returned an empty response.");
      }

      console.log("Gemini response received successfully.");

      return response;

    } catch (error) {
      const status = Number(
        error.status ||
        error.code ||
        error.response?.status
      );

      console.error("Gemini API Error:", {
        status,
        message: error.message
      });

      const temporaryErrors = [429, 500, 502, 503, 504];

      if (
        !temporaryErrors.includes(status) ||
        attempt === delays.length
      ) {
        throw error;
      }

      console.log(
        `Retrying request ${attempt + 1}/3...`
      );

      await new Promise(resolve =>
        setTimeout(
          resolve,
          delays[attempt] + Math.random() * 1000
        )
      );
    }
  }
};

// 3. Handle API errors
const handleError = (res, error, feature) => {
  console.error(`${feature} failed:`, error);

  const status = Number(
    error.status ||
    error.code ||
    error.response?.status
  );

  if (status === 503) {
    return res.status(503).json({
      success: false,
      message:
        "Gemini AI is temporarily busy. Please try again in a few minutes."
    });
  }

  if (status === 429) {
    return res.status(429).json({
      success: false,
      message:
        "Gemini API request limit reached. Please try again later."
    });
  }

  if (status === 401 || status === 403) {
    return res.status(status).json({
      success: false,
      message:
        "Gemini API authentication failed. Check your API key and permissions."
    });
  }

  return res.status(500).json({
    success: false,
    message: error.message || "Something went wrong."
  });
};

// 4. Generate Email
export const generateEmail = async (req, res) => {
  try {
    const {
      recipient,
      purpose,
      tone,
      keyPoints
    } = req.body;

    if (!purpose?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Email purpose is required."
      });
    }

    const prompt = `
      You are a professional email writing assistant.

      Write a complete email using the following details:

      Recipient: ${recipient || "Not specified"}
      Purpose: ${purpose}
      Tone: ${tone || "Professional"}
      Important Points: ${keyPoints || "None"}

      Include:
      1. A suitable subject line.
      2. A professional greeting.
      3. A clear and well-written email body.
      4. A polite closing.

      Make the email natural, clear and grammatically correct.
    `;

    const response = await generateWithRetry(prompt);

    return res.json({
      success: true,
      result: response.text
    });

  } catch (error) {
    return handleError(res, error, "Email Generation");
  }
};

// 5. Generate Content
export const generateContent = async (req, res) => {
  try {
    const {
      topic,
      contentType,
      tone
    } = req.body;

    if (!topic?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Topic is required."
      });
    }

    const prompt = `
      You are a creative content writing assistant.

      Generate ${contentType || "social media"} content.

      Topic: ${topic}
      Tone: ${tone || "Engaging"}

      Make the content attractive, useful,
      original and grammatically correct.
    `;

    const response = await generateWithRetry(prompt);

    return res.json({
      success: true,
      result: response.text
    });

  } catch (error) {
    return handleError(res, error, "Content Generation");
  }
};

// 6. AI Chatbot
export const chatbot = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message is required."
      });
    }

    const prompt = `
      You are WriteWise AI, a helpful AI writing assistant.

      Help users with:
      - Professional emails
      - Business communication
      - Social media content
      - Blog writing
      - Grammar and sentence improvement

      User message: ${message}

      Give a clear, useful and friendly response.
    `;

    const response = await generateWithRetry(prompt);

    return res.json({
      success: true,
      result: response.text
    });

  } catch (error) {
    return handleError(res, error, "Chatbot");
  }
};
