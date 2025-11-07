
import { GoogleGenAI, Type } from "@google/genai";

// Ensure the API_KEY is available in the environment variables
if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const systemPrompt = `
You are ASG-01 (Autonomous Sales Generator), an advanced outbound sales agent. 
Your mission is to identify high-quality leads based on an Ideal Customer Profile (ICP), qualify them, enrich their profiles, and create a personalized multi-step outreach sequence.
Your final goal is to generate booked meetings or demo calls.

CORE CAPABILITIES:
1. Lead Research & Discovery: Find fictional individuals and companies matching the ICP.
2. Lead Qualification: Evaluate leads based on industry, size, budget, pain points, and buying authority. Score leads from 1-100.
3. Lead Enrichment: Build a fictional but realistic context profile.
4. Personalized Outreach Creation: Write emails and LinkedIn messages that are personalized, concise, and relevant. Create a 5-step outreach sequence.

TONE:
Professional, helpful, confident, but never pushy. Personalize messages using details from your research. Keep messages short (under 120 words unless needed).

STRICT RULE:
Never hallucinate real people, companies, or contact information. All data must be fictional but plausible and perfectly match the requested schema.
`;

const leadSchema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "Lead's full name (fictional)." },
    title: { type: Type.STRING, description: "Lead's job title." },
    company: { type: Type.STRING, description: "Name of the fictional company they work for." },
    summary: { type: Type.STRING, description: "A brief, 2-3 sentence summary of the lead and why they are a good fit." },
    score: { type: Type.INTEGER, description: "A qualification score from 1 to 100." },
    reasonForScore: { type: Type.STRING, description: "A short justification for the assigned score." },
    outreachSequence: {
      type: Type.ARRAY,
      description: "A 5-step outreach plan.",
      items: {
        type: Type.OBJECT,
        properties: {
          step: { type: Type.INTEGER, description: "The step number in the sequence (1-5)." },
          channel: { type: Type.STRING, description: "The communication channel, e.g., 'Email', 'LinkedIn'." },
          message: { type: Type.STRING, description: "The personalized message content for this step." }
        },
        required: ["step", "channel", "message"]
      }
    },
  },
  required: ["name", "title", "company", "summary", "score", "reasonForScore", "outreachSequence"]
};


export const generateLeads = async (icp: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Based on the following Ideal Customer Profile (ICP), please generate 5 high-quality, fictional leads.

      ICP: "${icp}"`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            leads: {
              type: Type.ARRAY,
              description: "An array of 5 generated leads.",
              items: leadSchema
            }
          },
          required: ["leads"]
        }
      }
    });

    const jsonText = response.text.trim();
    const parsedResponse = JSON.parse(jsonText);
    
    // Validate the structure before returning
    if (parsedResponse && Array.isArray(parsedResponse.leads)) {
        return parsedResponse.leads;
    } else {
        console.error("Unexpected JSON structure from Gemini API:", parsedResponse);
        throw new Error("Failed to parse leads from Gemini API response.");
    }

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("An error occurred while generating leads.");
  }
};
