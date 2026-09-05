/**
 * geminiService.js
 * Calls Gemini 1.5 Flash to generate AI resolution suggestions for civic complaints.
 * Falls back to the static lookup table if the API key is missing or the call fails.
 */
import { getAIResolution } from './complaintUtils';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

/**
 * @param {string} issueType  - The issue category id (e.g. 'road-maintenance')
 * @param {string} description - The citizen's free-text description
 * @returns {Promise<{category, urgency, canResolve, steps, ecoPointsReward}>}
 */
export const getAISuggestion = async (issueType, description) => {
  // No key configured → use lookup table immediately
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'your_gemini_api_key_here') {
    console.info('[AI] No Gemini key configured — using static lookup table.');
    return getAIResolution(issueType, description);
  }

  try {
    const { GoogleGenerativeAI } = await import('@google/generative-ai');
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `You are a civic issue resolution assistant for Indian cities.
A citizen has reported the following civic problem.
Issue type: "${issueType}"
Citizen's description: "${description}"

Respond ONLY with a valid JSON object — no markdown, no code fences, nothing else.
The JSON must follow this exact schema:
{
  "category": "<one of: Infrastructure, Safety, Sanitation, Utilities, Environment, Recreation, General>",
  "urgency": "<one of: High, Medium, Low>",
  "canResolve": <true if the citizen can address this themselves, false if it requires authority>,
  "steps": ["<step 1>", "<step 2>", "<step 3>"],
  "ecoPointsReward": <integer between 0 and 100; 0 if canResolve is false>
}`;

    const result = await model.generateContent(prompt);
    const raw = result.response.text().trim();

    // Strip markdown code fences if the model wraps the output
    const cleaned = raw
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();

    const parsed = JSON.parse(cleaned);

    // Validate the critical fields are present
    if (
      !Array.isArray(parsed.steps) ||
      parsed.steps.length === 0 ||
      !parsed.urgency ||
      !parsed.category
    ) {
      throw new Error('Gemini response is missing required fields.');
    }

    return {
      category: parsed.category,
      urgency: parsed.urgency,
      canResolve: Boolean(parsed.canResolve),
      steps: parsed.steps.slice(0, 5), // cap at 5 steps
      ecoPointsReward: Number(parsed.ecoPointsReward) || 0,
    };
  } catch (err) {
    console.warn('[AI] Gemini call failed — falling back to static table.', err.message);
    return getAIResolution(issueType, description);
  }
};
