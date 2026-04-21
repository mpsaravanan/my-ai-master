# my-ai-master
# LLM Agent RAG Journey 2026 🚀

My **daily hands-on learning journey** to master Large Language Models, RAG (Retrieval-Augmented Generation), and Agentic AI systems using **LangChain.js + TypeScript**.

Built with clean architecture, multi-LLM support, and production best practices from Day 1.

---

## 🎯 Goal

Go from beginner to confidently building production-grade LLM applications and autonomous agents by the end of this journey.

- **Focus**: Practical, code-first learning
- **Tech Stack**: Node.js, TypeScript, LangChain.js, LangGraph.js
- **LLM Providers**: OpenAI (current), Groq, Gemini, Anthropic (easily switchable)

---

## 📁 Project Structure

```bash
llm-agent-rag-journey/
├── packages/                    # Monorepo - One project per milestone
│   ├── core-llm/               # ← Reusable LLM factory (most important)
│   ├── simple-chat/            # Day 1: Basic chat with memory
│   ├── prompt-engineering/     # Day 2: Advanced prompting
│   ├── rag-basics/             # Day 3: Basic RAG with documents
│   ├── rag-advanced/           # Day 4: Agentic RAG + citations
│   ├── tool-calling-agent/     # Day 5: Agents with tools
│   ├── langgraph-basics/       # Day 6: LangGraph workflows
│   ├── multi-agent/            # Advanced: Multi-agent systems
│   └── ...                     # More projects as we progress
│
├── docs/
│   └── daily-logs.md           # Daily learning journal
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
