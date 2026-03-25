import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY || "dummy_key_for_now",
);

export const analyzeResume = async (resumeText, jobDescriptionText = "") => {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
    You are an expert AI Resume Analyzer and Career Coach. 
    Analyze the following resume text. 
    ${jobDescriptionText ? `Also consider this Job Description: ${jobDescriptionText}` : ""}
    
    Provide a structured JSON response with the following keys exactly:
    - name: (string)
    - email: (string)
    - skills: (array of strings)
    - experience: (array of objects with title, company, duration, descriptions)
    - education: (array of objects with degree, institution, year)
    - projects: (array of objects with title, description)
    - resumeScore: (number 0-100)
    - atsCompatibilityScore: (number 0-100)
    - skillMatchPercentage: (number 0-100, if job description provided, else 0)
    - strengths: (array of strings)
    - weaknesses: (array of strings)
    - missingKeywords: (array of strings, especially compared to job description)
    - improvementSuggestions: (array of strings)
    
    Resume Text:
    ${resumeText}
  `;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    // Clean markdown formatting if present
    const jsonStr = text.replace(/```json/g, "").replace(/```/g, "");
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("AI Analysis Error:", error);
    throw new Error("Failed to analyze resume with AI.");
  }
};
