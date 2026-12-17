# Python in AI — Industry-Grade Python for Real-Time AI

> **Interactive, bilingual (English + Easy Hindi) self-paced course** with daily-use analogies, playable browser games, XP progression, retrieval quizzes, and printable cheat sheets.

[![Start Interactive Course](https://img.shields.io/badge/Start_Interactive_Course-Launch_Python_in_AI-2563eb?style=for-the-badge)](https://<your-username>.github.io/<your-repo>/)

---

## What You Will Learn

Modern AI applications stream responses token-by-token, call multiple tools concurrently, validate untrusted LLM outputs, and recover gracefully from timeouts and rate limits. This course teaches those exact production Python skills in 6 focused modules:

- **Concurrent AI Execution:** Run multiple LLM/API and database calls together using `asyncio.TaskGroup()` without blocking.
- **Crash-Proof AI Data Contracts:** Validate and enforce strict schemas on LLM JSON outputs with **Pydantic**.
- **Real-Time Token Streaming:** Build low-latency, memory-efficient streams using `yield` and `async for`.
- **Production Guardrails:** Prevent hung requests and connection leaks using `async with`, `asyncio.timeout()`, and `@retry` decorators.
- **Live AI APIs:** Serve streaming chat (**SSE**) and 2-way voice/multimodal agents (**WebSockets**) with **FastAPI**.

---

## Who This Course Is For

- **Python Learners & Developers:** Move beyond basic scripts to industry-grade async Python architecture.
- **AI Engineering Interviews:** Master the event loop, structured outputs, streaming protocols, and reliability patterns.
- **Freelancers & Builders:** Ship fast, reliable real-time AI chatbots, copilots, and SaaS backends.

---

## Course Modules, Games & Cheat Sheets

| # | Module | Playable Game | Cheat Sheet |
|---|---|---|---|
| **01** | [Why `async` Powers Real-Time AI](./lessons/0001-why-async-powers-realtime-ai.html) | Event Loop Chef | [`asyncio` Core Patterns](./reference/0001-asyncio-core-patterns.html) |
| **02** | [Type Hints & Pydantic Contracts](./lessons/0002-type-hints-and-pydantic-contracts.html) | Schema Guard | [Typing & Pydantic](./reference/0002-typing-and-pydantic-cheatsheet.html) |
| **03** | [Generators & Token Streaming](./lessons/0003-generators-and-realtime-streaming.html) | Token Streamer (TTFT) | [Generators & Streaming](./reference/0003-generators-and-streaming-cheatsheet.html) |
| **04** | [Context Managers & Guardrails](./lessons/0004-context-managers-decorators-guardrails.html) | Guardrail Builder | [Decorators & Timeouts](./reference/0004-decorators-and-context-managers.html) |
| **05** | [FastAPI, SSE & WebSockets](./lessons/0005-fastapi-sse-and-websockets.html) | Protocol Matchmaker | [FastAPI Real-Time APIs](./reference/0005-fastapi-realtime-apis.html) |
| **06** | [Capstone: Real-Time AI Agent](./lessons/0006-capstone-realtime-ai-agent.html) | Production Bug Hunter | [Production Ship Checklist](./reference/0006-production-ai-checklist.html) |

---

## Course Highlights

- **Dark & Light Mode** + **One-Click Copy** on every code snippet.
- **XP & Level Progression** (`Starter` → `Python Builder` → `Async Architect` → `Real-Time AI Engineer`).
- **Printable Cheat Sheets** formatted for quick review and PDF export.
