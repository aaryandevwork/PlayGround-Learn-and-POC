
import { X, Copy, Sparkles, FileJson, Info } from "lucide-react";

const exampleJSON = `[
  {
    "title": "Two Sum",
    "description": "Given an array of integers and a target, return the indices of two numbers that add up to the target.",
    "type": "python",
    "difficulty": "easy",
    "points": 10,
    "constraints": [
      "2 <= nums.length <= 10000",
      "Exactly one valid answer exists."
    ],
    "examples": [
      {
        "input": "nums = [2, 7, 11, 15], target = 9",
        "output": "[0, 1]",
        "explanation": "nums[0] + nums[1] = 2 + 7 = 9."
      }
    ],
    "starterCode": "def two_sum(nums, target):\\n    # Write your code here\\n    pass",
    "testCases": [
      {
        "input": "[2, 7, 11, 15], 9",
        "expectedOutput": "[0, 1]",
        "isHidden": false
      },
      {
        "input": "[3, 2, 4], 6",
        "expectedOutput": "[1, 2]",
        "isHidden": true
      }
    ]
  }
]`;

const aiPrompt = `I want you to generate coding practice questions for my coding practice platform.

Follow the exact JSON structure and field names provided in the example.

REQUIREMENTS:
1. Generate the requested number of unique questions (10, 20, 30, etc.).
2. Follow the selected programming language and difficulty.
3. Every question must contain:
   - title
   - description
   - type
   - difficulty
   - points
   - constraints
   - examples
   - starterCode
   - testCases
4. Follow the exact JSON structure and data types.
5. Include meaningful visible and hidden test cases.
6. Ensure all expected outputs are logically correct.
7. Do not add questionNumber, _id, createdBy or other database-generated fields.
8. Return only valid JSON without Markdown code fences or explanations.

AVOID DUPLICATES:
I will attach an exported JSON file containing ALL questions already saved in my platform.
Read the complete file carefully.
Do not generate questions with the same or substantially similar titles, problem statements, or logic.
Generate only new and unique questions.

MY REQUIREMENTS:
Programming language: [Python / SQL]
Number of questions: [10 / 20 / 50]
Difficulty: [Easy / Medium / Hard / Mixed]
Topic: [Specify topic]

EXAMPLE JSON STRUCTURE:
[Paste the example JSON structure here]

ALREADY SAVED QUESTIONS:
I will attach the complete exported JSON file from my platform.
Use it as a reference to avoid duplicates.

Now generate the requested questions following all the instructions. Return only valid JSON.`;

const AIQuestionGuideModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      alert("Copied successfully!");
    } catch (error) {
      alert("Unable to copy. Please copy manually.");
    }
  };

  const handleCopyPrompt = () => {
    const completePrompt = aiPrompt.replace(
      "[Paste the example JSON structure here]",
      exampleJSON
    );

    handleCopy(completePrompt);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-xl">

        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[var(--border-default)] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-md bg-purple-500/10 p-2 text-purple-500">
              <Sparkles size={20} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                AI Question Generator Guide
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Generate questions using AI and import them easily.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-md p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5">

          {/* Example Structure */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
                  <FileJson size={18} />
                  Example JSON Structure
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Follow this exact structure when creating questions.
                </p>
              </div>

              <button
                onClick={() => handleCopy(exampleJSON)}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-default)] px-3 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-muted)]"
              >
                <Copy size={15} />
                Copy Example
              </button>
            </div>

            <pre className="max-h-72 overflow-auto rounded-md border border-[var(--border-default)] bg-[var(--bg-muted)] p-4 text-xs leading-6 text-[var(--text-primary)]">
              <code>{exampleJSON}</code>
            </pre>
          </section>

          {/* AI Prompt */}
          <section className="space-y-3">
            <div>
              <h3 className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
                <Sparkles size={18} className="text-purple-500" />
                Prompt for AI
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Copy this prompt and paste it into ChatGPT, Gemini or another AI tool.
              </p>
            </div>

            <div className="rounded-md border border-[var(--border-default)] bg-[var(--bg-muted)] p-4">
              <p className="whitespace-pre-wrap text-sm leading-6 text-[var(--text-secondary)]">
                {aiPrompt}
              </p>
            </div>

            <button
              onClick={handleCopyPrompt}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-purple-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-purple-700"
            >
              <Copy size={16} />
              Copy AI Prompt
            </button>
          </section>

          {/* Instructions */}
          <section className="rounded-md border border-blue-500/20 bg-blue-500/5 p-4">
            <h3 className="mb-3 flex items-center gap-2 font-semibold text-[var(--text-primary)]">
              <Info size={18} className="text-blue-500" />
              Important Instructions
            </h3>

            <ol className="list-inside list-decimal space-y-2 text-sm leading-6 text-[var(--text-secondary)]">
              <li>Go to the Export Questions option in the admin panel.</li>
              <li>Select All Questions and download the complete JSON file.</li>
              <li>Copy the example JSON structure and AI prompt.</li>
              <li>Paste the prompt into your preferred AI tool.</li>
              <li>Attach the exported JSON file so AI can identify existing questions.</li>
              <li>Specify the programming language, number of questions, difficulty and topic.</li>
              <li>Download the generated JSON file.</li>
              <li>Open Import Questions and upload the generated file.</li>
            </ol>
          </section>

          <p className="text-xs text-[var(--text-muted)]">
            Note: AI-generated questions should be reviewed and tested before importing.
            The platform also checks for duplicate titles and question types during import.
          </p>
        </div>

        {/* Footer */}
        <div className="flex shrink-0 justify-end border-t border-[var(--border-default)] px-5 py-4">
          <button
            onClick={onClose}
            className="rounded-md border border-[var(--border-default)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-muted)]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIQuestionGuideModal;
