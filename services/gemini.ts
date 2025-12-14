import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCCode = async (requirement: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `You are an expert C programmer.
      The user wants a modular C language implementation for a Library Management System component.
      
      Requirement: ${requirement}

      STRICT RULES:
      1. ONLY return the C code within markdown code blocks.
      2. Ensure strict modularity (header files vs source files structure suggestion).
      3. Use 'struct' for data models (Book, Member).
      4. Implement proper file handling (fopen, fwrite, fread) in the examples.
      5. Include an innovative feature in the code, like a binary search tree index or a hash map for book lookups to satisfy the "optimized component" requirement.
      6. Do NOT include conversational filler, just the explanation of the module and the code.
      `,
    });

    return response.text || "// No code generated. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return `// Error generating code: ${(error as Error).message}\n// Please check your API key configuration.`;
  }
};
