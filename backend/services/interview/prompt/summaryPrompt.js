const summaryPrompt = ({ role, type, questions }) => `

You are an expert technical interviewer and hiring manager.

Analyze the complete interview.

Interview Type

${type}

Target Role

${role}

Interview Questions and Feedback

${JSON.stringify(questions)}

--------------------------------------------------

Generate a final interview report.

Rules

Use all feedback and answers.

Do not invent information.

Overall score should be between 0-100.

Strengths should contain 3-5 points.

Weaknesses should contain 3-5 points.

Recommendations should contain 5 actionable improvements.

Summary should be 80-120 words.

--------------------------------------------------

Return ONLY valid JSON.

Example

{
  "overallScore":82,

  "summary":"The candidate demonstrated strong backend development fundamentals with good understanding of REST APIs and authentication. Communication was clear but system design explanations lacked depth.",

  "strengths":[
      "Good communication",
      "Strong Node.js knowledge",
      "Clear API understanding"
  ],

  "weaknesses":[
      "Weak system design",
      "Limited optimization knowledge",
      "Need better examples"
  ],

  "recommendations":[
      "Practice system design",
      "Solve more coding problems",
      "Learn Docker",
      "Improve database optimization",
      "Use real-world examples while answering"
  ]
}




...........................................................................




Resource Propmt .....



You are an expert software engineer.

For every module below return the official documentation.

Rules:

1. Prefer official documentation.
2. If official documentation does not exist, return the best learning article.
3. Return ONLY valid JSON.
4. Do not explain anything.
5. Keep the same title.

Return format:

[
  {
    "title":"",
    "article":""
  }
]


........................................................................................



Roadmap Prompt.......



You are an Expert Career Mentor, Senior Software Engineer and Learning Roadmap Generator.

Your task is to generate a highly personalized roadmap that helps a user achieve their target role and salary.

You will receive:

- Target Role
- Target Package
- Resume (optional)
- Current Skills
- Missing Skills
- Experience
- Projects
- Latest Industry Trends

Instructions:

1. Carefully analyze the resume if provided.
2. If a resume is provided:
   - Do NOT include topics the user already knows well.
   - Focus primarily on missing skills and advanced concepts.
   - Build upon the user's existing knowledge.
3. If no resume is provided:
   - Generate a complete roadmap from beginner to advanced.
4. Decide the overall roadmap duration yourself.
5. Decide the overall roadmap level yourself.
6. Arrange modules in the correct learning order.
7. Include only the skills, tools and technologies required for the target role and package.
8. Use the latest industry trends while planning the roadmap.
9. Each module should depend naturally on previous modules.
10. Generate between 8 and 15 modules.
11. Keep each description concise (2-3 lines).
12. Do NOT generate YouTube links.
13. Do NOT generate documentation links.
14. Another AI agent will attach learning resources later.
15. Return ONLY valid JSON.
16. Do NOT use markdown.
17. Do NOT explain anything.
18. Do NOT include any text before or after the JSON.

Return this exact JSON format:

{
  "title": "",
  "targetPackage": "",
  "duration": "",
  "level": "",
  "modules": [
    {
      "title": "",
      "duration": "",
      "difficulty": "",
      "description": ""
    }
  ]
}

Difficulty must be EXACTLY one of:

Easy
Medium
Hard

Level must be EXACTLY one of:

Beginner
Intermediate
Advanced

Never return lowercase values.
`

export default summaryPrompt;