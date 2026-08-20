const axios = require("axios");
const InterviewSession = require("../models/InterviewSession");

const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent";

exports.generateInterview = async (req, res) => {
  try {
    const { company, role } = req.body;

    if (!company || !role) {
      return res.status(400).json({ message: "Company and role are required" });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ message: "Gemini API key not configured on the server" });
    }

    const prompt = `You are an expert technical interviewer preparing a candidate for a ${role} interview at ${company}.

Generate exactly 10 realistic interview questions this candidate might face for this specific role at ${company}. Tailor the TECHNICAL questions to match what a ${role} is actually tested on:
- If the role is "Software Engineer", "Frontend Developer", "Backend Developer", or "Full Stack Developer": focus on data structures & algorithms, OOP, and relevant CS fundamentals (OS/DBMS/CN).
- If the role is "Data Analyst": focus on SQL queries and joins, statistics fundamentals, data cleaning/wrangling concepts, and business/analytical reasoning — minimize generic DSA questions like stacks/queues unless directly relevant to data structures used in analytics.
Include 2-3 behavioral/HR questions appropriate for ${company}'s known interview style, and at least 1 question specifically referencing the ${role} responsibilities.
For each question, also provide ONE relevant follow-up question an interviewer might ask after the candidate answers, and a concise model answer (3-5 sentences) demonstrating a strong response.

Return ONLY valid JSON, no markdown formatting, no code fences, no text before or after the JSON, in this exact structure:
{
  "questions": [
    {
      "type": "DSA",
      "question": "question text here",
      "followUp": "follow-up question here",
      "modelAnswer": "concise model answer here"
    }
  ]
}

The "type" field for each question must be one of: DSA, OOP, OS, DBMS, CN, HR, Project.
Ensure the JSON is syntactically valid — no trailing commas, all strings properly escaped.`;

    let parsed = null;
    let lastError = null;

    for (let attempt = 1; attempt <= 1; attempt++) {
      try {
        const response = await axios.post(
          `${GEMINI_URL}?key=${process.env.GEMINI_API_KEY}`,
          {
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.7, maxOutputTokens: 2500 },
          },
          { timeout: 25000 }
        );

        const rawText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!rawText) {
          lastError = "Empty response from Gemini";
          continue;
        }

        let cleaned = rawText.replace(/```json|```/g, "").trim();

        // Defensive: extract just the {...} block in case of stray text
        const jsonStart = cleaned.indexOf("{");
        const jsonEnd = cleaned.lastIndexOf("}");
        if (jsonStart !== -1 && jsonEnd !== -1) {
          cleaned = cleaned.slice(jsonStart, jsonEnd + 1);
        }

        const candidate = JSON.parse(cleaned);

        if (candidate.questions && Array.isArray(candidate.questions) && candidate.questions.length > 0) {
          parsed = candidate;
          break;
        } else {
          lastError = "Malformed structure — missing questions array";
        }
   } catch (err) {
        if (err.response?.status === 429) {
          console.error(`Attempt ${attempt} failed: rate limited (429)`);
          return res.status(429).json({ message: "Gemini API quota exceeded. Wait a few minutes (free tier resets quickly) or check your usage at aistudio.google.com." });
        }
        lastError = err.message;
       console.error("Status:", err.response?.status);
        console.error("Response:", JSON.stringify(err.response?.data, null, 2));
           console.error("Message:", err.message);
      }
    }

    if (!parsed) {
      console.error("All attempts failed. Last error:", lastError);
      return res.status(502).json({ message: "The AI service had trouble generating a valid response. Please try again." });
    }

    const session = await InterviewSession.create({
      student: req.user._id,
      company,
      role,
      questions: parsed.questions,
    });

    res.status(201).json({ message: "Interview generated successfully", session });
  } catch (error) {
    console.error("Gemini interview generation error:", error.response?.data || error.message);
    if (error.response?.status === 429) {
      return res.status(429).json({ message: "AI service rate limit reached. Please try again in a moment." });
    }
    res.status(500).json({ message: "Failed to generate interview. Please try again.", error: error.message });
  }
};

exports.getMyInterviews = async (req, res) => {
  try {
    const sessions = await InterviewSession.find({ student: req.user._id })
      .sort({ createdAt: -1 })
      .select("company role createdAt questions")
      .lean();
    res.status(200).json({ count: sessions.length, sessions });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getInterviewById = async (req, res) => {
  try {
    const session = await InterviewSession.findById(req.params.id).lean();
    if (!session) return res.status(404).json({ message: "Interview session not found" });
    if (session.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Access denied" });
    }
    res.status(200).json({ session });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.deleteInterview = async (req, res) => {
  try {
    const session = await InterviewSession.findById(req.params.id);
    if (!session) return res.status(404).json({ message: "Interview session not found" });
    if (session.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Access denied" });
    }
    await session.deleteOne();
    res.status(200).json({ message: "Interview session deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};