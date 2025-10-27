import { GoogleGenAI } from "@google/genai";
import type { GenerateContentResponse } from "@google/genai";

// This is a mock implementation. In a real application, the API key would be
// handled on a secure backend, not exposed in the frontend.
// The code assumes `process.env.API_KEY` is available, as per instructions.
// Since this is a frontend-only demo, we will simulate API calls.

const useMock = true; // Set to false to try using a real API key if available

let ai: GoogleGenAI | null = null;
try {
  if (process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
} catch (error) {
  console.error("API_KEY not found or invalid. Running in mock mode.", error);
}


const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const optimizeResume = async (resumeText: string, jobDescription: string): Promise<string> => {
  if (useMock || !ai) {
    await sleep(1500);
    return `
### Optimized Professional Summary
Results-driven Software Engineer with 5+ years of experience in developing, testing, and maintaining scalable web applications. Proficient in React, Node.js, and TypeScript. Proven ability to lead projects and collaborate with cross-functional teams to deliver high-quality software solutions.

### Key Skills
- **Frontend:** React, TypeScript, Tailwind CSS, Next.js
- **Backend:** Node.js, Express, Python
- **Databases:** PostgreSQL, MongoDB, Firestore
- **Tools:** Git, Docker, Jenkins, Jira

### Professional Experience
**Senior Software Engineer | Tech Solutions Inc.** (2020-Present)
- Led the development of a new client-facing dashboard using React and TypeScript, improving user engagement by 30%.
- Optimized backend services, reducing API response times by 50%.
    `;
  }

  const prompt = `Improve this resume to match the following job description. Optimize keywords, fix grammar, and rewrite the summary professionally. Format the output in Markdown.
Resume:
---
${resumeText}
---
Job description:
---
${jobDescription}
---
`;

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });
  return response.text;
};

export const findJobRoles = async (skills: string): Promise<string> => {
  if (useMock || !ai) {
    await sleep(1500);
    return `
### 1. Frontend Developer
**Description:** Specializes in building the user interface of websites and web applications. You'll work with technologies like HTML, CSS, and JavaScript frameworks like React.
**Skills to Learn:**
- Advanced React Hooks
- GraphQL
- Web Performance Optimization

### 2. UI/UX Designer
**Description:** Focuses on the user experience and visual design of a product. You'll create wireframes, prototypes, and user flows.
**Skills to Learn:**
- Figma or Sketch
- User Research Methodologies
- Interaction Design Principles

### 3. Full-Stack Developer
**Description:** Works on both the frontend (client-side) and backend (server-side) of an application.
**Skills to Learn:**
- Node.js/Express or Python/Django
- Database Management (SQL/NoSQL)
- API Design (REST/GraphQL)
`;
  }

  const prompt = `Based on the following resume/skills, suggest 3 suitable job roles, a brief description for each, and 3 key skills to learn for that role. Format as Markdown.
Skills/Resume:
---
${skills}
---
`;

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });
  return response.text;
};

export const analyzeLinkedInProfile = async (profileText: string): Promise<string> => {
  if (useMock || !ai) {
    await sleep(1500);
    return `
### Improved Headline
**Software Engineer | React, Node.js, TypeScript | Building Scalable & User-Friendly Web Applications**

### Improved "About" Section
Passionate and detail-oriented Software Engineer with a strong foundation in creating efficient and scalable web applications. With expertise in the MERN stack and a keen eye for UI/UX, I thrive on solving complex problems and collaborating with teams to deliver high-quality products.

I am always eager to learn new technologies and take on challenging projects that push my skills to the next level. Let's connect and build something amazing together!
`;
  }

  const prompt = `Analyze the following LinkedIn profile text. Provide an improved 'Headline' and an 'About' section. Keep the tone professional and engaging. Format as Markdown.
Profile Text:
---
${profileText}
---
`;

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });
  return response.text;
};


export async function* streamInterview(
  jobRole: string,
  history: { role: string; parts: { text: string }[] }[],
  resumeContext: string | null
) {
  if (useMock || !ai) {
    let questions = [
      `Great, let's start. Can you tell me about a challenging project you've worked on as a ${jobRole}?`,
      "That's interesting. How do you handle tight deadlines and pressure?",
      "Describe a time you had a conflict with a team member and how you resolved it.",
      "Thank you for your time. Do you have any questions for me?"
    ];

    if (resumeContext) {
        questions.unshift(`I see from your resume that you have experience with [mention a skill from resume]. Can you elaborate on that?`);
    }
    
    // Simulate initial question
    const initialQuestion = questions[0].split(' ');
    for (const word of initialQuestion) {
      await sleep(100);
      yield `${word} `;
    }

  } else {
    // In a real implementation, you would manage a chat session
    let systemInstruction = `Act as an interviewer for a ${jobRole}. Ask one question at a time and evaluate my response for clarity, confidence, and correctness. Keep your questions concise.`

    if (resumeContext) {
      systemInstruction += `\n\nThe candidate has provided the following resume for context:\n---\n${resumeContext}\n---\nUse this to ask more relevant questions about their experience.`;
    }
      
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      history: history,
      config: {
        systemInstruction,
      }
    });
    
    const lastMessage = history[history.length - 1].parts[0].text;
    const result = await chat.sendMessageStream({ message: lastMessage });

    for await (const chunk of result) {
      yield chunk.text;
    }
  }
}