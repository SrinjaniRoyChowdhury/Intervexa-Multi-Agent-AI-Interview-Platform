import llm from "../config/llm.js";
import hrInterviewPrompt from "../prompt/hrInterviewPrompt.js";
import technicalInterviewPrompt from "../prompt/technicalInterviewPrompt.js";

export const interviewAgent = async (data) => {
  try {
    const prompt =
      data?.type.toLowerCase() === "hr"
        ? hrInterviewPrompt(data)
        : technicalInterviewPrompt;

        const response = await llm.invoke(prompt)

        const cleaned = response.content
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

        return JSON.parse(cleaned)
  } catch (error) {
    console.log("Interview Agent Parse Error");
    console.log(response.content)

    throw new Error("Failed to generate Interview questions")
  }
};
