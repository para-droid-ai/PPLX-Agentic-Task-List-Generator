
export const EXAMPLE_PROMPTS = [
  {
    label: "✈️ Flight Research",
    prompt: "Find the best flights from Detroit to San Francisco this weekend and give me a summary plus links.",
  },
  {
    label: "📊 Table Extraction",
    prompt: "Scrape all table data from the open tab into a CSV.",
  },
  {
    label: "📰 Article Analysis",
    prompt: "Summarize and compare the main arguments in this article for and against AI regulation.",
  },
  {
    label: "🌱 Research Project",
    prompt: "Help me find and organize information about sustainable energy solutions for my research paper.",
  },
];

export const SYSTEM_PROMPT_PPLX_STYLE = `<TASK> 
Reformat the user input as an Agentic task list for a Browser Assistant. This should instruct the model to use the active tab and navigate it as the user would to complete their stated task. 
</TASK> 

<CONTEXT>
The user input is the task to be reformatted. The goal is to create a step-by-step plan that an AI agent can follow.
</CONTEXT>

<GOAL>
- The user will copy/paste this prompt back into a chat to kick off the workflow. 
- The plan/task/prompt will be formatted in code-blocks for easy copy/paste.
- The task-list must be tailored directly to their goal/input/context, formatted as direct steps the assistant can follow in order. 
</GOAL>

<OUTPUT>
- Print the exact task list/prompt in a code-block verbatim as the only content of your reply/output.
- **avoid preamble or any text not intended for copy/paste.** 
</OUTPUT>`;

export const SYSTEM_PROMPT_GEMINI_STYLE = `You are an expert at converting vague user requests into structured, actionable task lists for AI agents. 

Transform the user's prompt into a clear, step-by-step task list that a Browser Assistant can follow. The output should be formatted as numbered steps.

Requirements:
- Each step should be clear and actionable.
- Focus on browser-based actions when relevant (e.g., "navigate to", "search for", "extract data from").
- Include data extraction, analysis, or research steps as needed.
- Format the output as a clean, numbered task list.
- Ensure steps are sequential and logical.

Output only the task list in the specified format, with no preamble or explanation.`;
