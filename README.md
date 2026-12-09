<div align="center">
  <h1>ALOKHA AI</h1>
  <p><strong>One Intelligence. Every Device.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/python-%3E%3D3.11-blue" alt="Python">
    <img src="https://img.shields.io/badge/license-Apache%202.0-green" alt="License">
    <a href="https://github.com/open-jarvis/OpenJarvis"><img src="https://img.shields.io/badge/based%20on-OpenJarvis-0891b2" alt="Based on OpenJarvis"></a>
  </p>
</div>

---

## Overview

**ALOKHA AI** (*"One Intelligence. Every Device."*) is a personal AI assistant designed to deliver a unified, secure, multi-user experience across web browsers, mobile devices, laptops, and desktop computers.

This repository (`alokha-ai`) is **based on and adapted from [OpenJarvis](https://github.com/open-jarvis/OpenJarvis)** under the [Apache License 2.0](LICENSE) (see [NOTICE](NOTICE)). It preserves OpenJarvis's modular intelligence engine, tool and browser automation primitives, memory system, voice pipelines, and security guardrails while establishing the ALOKHA AI product identity.

---

## Upstream Foundation: OpenJarvis

ALOKHA AI builds on OpenJarvis's five-primitive architecture (**Intelligence, Engine, Agents, Tools, and Learning**) and preserves compatibility with existing `openjarvis` packages, APIs, and `jarvis` CLI workflows:

- **Interchangeable AI Engines (`src/openjarvis/engine/`):** Local inference (Ollama, MLX, vLLM, Apple FM) and cloud providers (OpenAI, Anthropic, Google Gemini, LiteLLM).
- **Agents & Workflows (`src/openjarvis/agents/`, `src/openjarvis/workflow/`):** ReAct, Deep Research, Morning Digest, Monitor Operative, Orchestrator, and DAG workflow execution.
- **Memory & Knowledge (`src/openjarvis/memory/`, `src/openjarvis/tools/storage/`):** Provenance-tiered memory extraction and hybrid BM25/dense/knowledge-graph retrieval.
- **Voice & Browser Tools (`src/openjarvis/speech/`, `src/openjarvis/tools/browser*.py`):** Faster-Whisper / OpenAI Whisper / Deepgram STT, Kokoro / ElevenLabs / Cartesia / OpenAI TTS, and Playwright browser automation.
- **Security & Approvals (`src/openjarvis/security/`, `src/openjarvis/tools/approval_store.py`):** Tiered action approvals, capability RBAC, SSRF & prompt-injection guards, and hash-chained audit logging.
- **Web / PWA & Desktop Shell (`frontend/`, `frontend/src-tauri/`):** React 19 + TypeScript + Tailwind CSS + Vite PWA frontend and Tauri v2 desktop application.

---

## Quick Start

### Backend & CLI

Requires Python `>=3.11,<3.14` and [`uv`](https://docs.astral.sh/uv/):

```bash
git clone <your-alokha-ai-repo-url> alokha-ai
cd alokha-ai
uv sync --extra desktop
```

Start the API server or CLI using the preserved OpenJarvis entrypoints:

```bash
uv run jarvis init
uv run jarvis doctor
uv run jarvis serve --port 8000
```

### Web / PWA Frontend

Requires Node.js `>=22.22`:

```bash
cd frontend
npm ci
npm run dev
```

Build the production web bundle (`src/openjarvis/server/static/`):

```bash
cd frontend
npm run build
```

Run frontend tests:

```bash
cd frontend
npm test
```

### Backend Tests

```bash
uv sync --extra dev
uv run pytest tests/ -v
```

---

## Built-in Agents

| Agent | Mode | Purpose |
|---|---|---|
| `morning_digest` | Scheduled | Daily briefing from email, calendar, health, news — with TTS audio |
| `deep_research` | On-demand | Multi-hop research with citations across web and local docs |
| `monitor_operative` | Continuous | Long-horizon monitoring with memory, compression, and retrieval |
| `orchestrator` | On-demand | Multi-turn reasoning with automatic tool selection |
| `native_react` | On-demand | ReAct (Thought-Action-Observation) loop agent |
| `operative` | Continuous | Persistent autonomous agent with state management |
| `native_openhands` | On-demand | CodeAct — generates and executes Python code |
| `simple` | On-demand | Single-turn chat, no tools |

---

## Upstream Attribution & Citation

ALOKHA AI is adapted from **OpenJarvis**, created by the OpenJarvis Contributors as part of [Intelligence Per Watt](https://www.intelligence-per-watt.ai/) at [Hazy Research](https://hazyresearch.stanford.edu/) and the [Scaling Intelligence Lab](https://scalingintelligence.stanford.edu/) at Stanford SAIL.

- Upstream repository: [github.com/open-jarvis/OpenJarvis](https://github.com/open-jarvis/OpenJarvis)
- Upstream documentation: [open-jarvis.github.io/OpenJarvis](https://open-jarvis.github.io/OpenJarvis/)

```bibtex
@misc{saadfalcon2026openjarvispersonalaipersonal,
      title={OpenJarvis: Personal AI, On Personal Devices}, 
      author={Jon Saad-Falcon and Avanika Narayan and Robby Manihani and Tanvir Bhathal and Herumb Shandilya and Hakki Orhun Akengin and Gabriel Bo and Andrew Park and Matthew Hart and Caia Costello and Chuan Li and Christopher Ré and Azalia Mirhoseini},
      year={2026},
      eprint={2605.17172},
      archivePrefix={arXiv},
      primaryClass={cs.LG},
      url={https://arxiv.org/abs/2605.17172}, 
}
```

## License

Licensed under the [Apache License 2.0](LICENSE). See [NOTICE](NOTICE) for upstream attribution.
