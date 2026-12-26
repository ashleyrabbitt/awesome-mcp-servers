export const december26News = [
  {
    "id": "github-copilot-jetbrains-cron-automation-stop-check",
    "date": "2026-12-24",
    "datePublished": "2026-12-26",
    "dateModified": "2026-12-26",
    "topic": "Agents",
    "publisher": "GitHub",
    "art": "agents",
    "title": "Copilot for JetBrains adds scheduled automations. Test the stop control before relying on them",
    "description": "GitHub adds cron scheduling and stop controls in preview for Copilot in JetBrains. Start with a small read-only task and review its tool permissions.",
    "summary": "GitHub updated its Copilot plugin for JetBrains IDEs on December 24. A developer can carry an inline conversation into the main chat with pending changes preserved. Preview automation features add cron schedules and a way to interrupt a run from its details. The release also introduces agent tool-request review actions and interactive MCP requests.",
    "takeaway": "A recurring coding task can begin when its original author is away. Define the allowed actions, schedule, review owner and conditions for stopping it, then exercise the stop control before relying on an unattended run.",
    "action": "In an owned test repository, schedule a report from fictional test fixtures with no write actions or external services. Inspect the next run time, stop one test run, and check its recorded state. Review a tool request before approving it. Record whether the run stayed in scope.",
    "caveat": "GitHub describes cron scheduling and stopping automations as preview features. Availability depends on plugin version and applicable policies. Remote sessions require suitable host permissions. AI Superpower has not independently tested the update.",
    "sourceTitle": "GitHub Changelog · Automations cron trigger and more in Copilot for JetBrains",
    "sourceUrl": "https://blog.github.com/changelog/2026-12-24-automations-cron-trigger-and-more-in-copilot-for-jetbrains/",
    "next": [
      "/security",
      "Review the agent permission boundary"
    ]
  },
  {
    "id": "openai-agents-sdk-live-input-checkpoint-upgrade-test",
    "date": "2026-12-24",
    "datePublished": "2026-12-26",
    "dateModified": "2026-12-26",
    "topic": "Agents",
    "publisher": "OpenAI",
    "art": "agents",
    "title": "OpenAI’s Python Agents SDK adds live input and resumable reasoning. Check who can restore a paused run",
    "description": "Version 0.30.0 introduces opt-in steering and resumable reasoning deadlines. Rehearse the reader upgrade and correction path before deploying it.",
    "summary": "The December 24 Python Agents SDK 0.30.0 release supports adding input to a running task and steering it with a correction. An opt-in deadline feature can preserve a reasoning checkpoint in supported configurations. The release also changes initial guardrail input options and addresses several interrupted-run recovery cases.",
    "takeaway": "A checkpoint is useful only if a compatible worker can resume it without repeating an already completed action. A mid-run correction also needs to reach the right point in the task, especially when another tool or agent is about to take over.",
    "action": "Use a fictional request to draft a support reply. Pause it before a handoff, change one detail, then resume under the new version and compare the output with a known answer. Verify the reader accepts the saved state and that the handoff consumes the correction. Keep a compatible reader for rollback.",
    "caveat": "The release notes describe live input and deadlines as opt-in, and the reasoning deadline feature as beta with supported Responses configurations. Earlier 0.29.0 readers cannot resume the new schema 1.29 state. Check manual compaction, sandbox restores and dependency changes before upgrading; this brief is not an independent compatibility test.",
    "sourceTitle": "OpenAI Agents SDK for Python · Release v0.30.0",
    "sourceUrl": "https://github.com/openai/openai-agents-python/releases/tag/v0.30.0",
    "next": [
      "/services/project-briefs",
      "Specify the checkpoint, review owner and acceptance cases"
    ]
  },
  {
    "id": "ollama-04026-tool-call-empty-argument-regression",
    "date": "2026-12-24",
    "datePublished": "2026-12-26",
    "dateModified": "2026-12-26",
    "topic": "Agents",
    "publisher": "Ollama",
    "art": "data",
    "title": "Ollama updates tool calling in v0.40.26. Check a call with no arguments before upgrading",
    "description": "The December 24 release changes tool-call handling and response streaming. Compare the structured calls from your existing fixtures before changing versions.",
    "summary": "Ollama released v0.40.26 with changes to Muse Glimmer tool calling, streaming through its OpenAI-compatible Responses API, and prompt-cache retention in its MLX runner. It also fixes a chat-completions error involving an earlier tool call with empty arguments.",
    "takeaway": "Agent integration reliability depends on the actual structured tool requests an application receives. An upgrade can change streaming or parsing behavior without changing the visible chat answer.",
    "action": "On a non-production environment, define a read-only clock-like mock tool with no required arguments and another mock tool requiring a city name. Replay the same synthetic conversation before and after updating. Inspect argument parsing, the final result and any errors; keep the model, prompt and machine fixed while comparing.",
    "caveat": "These are Ollama's release notes, not independently measured speed or tool-call performance. Model and runner support differ. Check whether the release applies to your local configuration, and use fictional inputs rather than connecting real tools for this exercise.",
    "sourceTitle": "Ollama · Release v0.40.26",
    "sourceUrl": "https://github.com/ollama/ollama/releases/tag/v0.40.26",
    "next": [
      "/tool-trial",
      "Record a repeatable tool-call comparison"
    ]
  }
];
