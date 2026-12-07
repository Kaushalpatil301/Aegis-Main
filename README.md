# AEGIS

**AEGIS (Agentic Emergency Grade Intelligent System)** is a multi-agent asynchronous emergency dispatch and hospital-routing platform. It ingests emergency reports across web, voice, SMS, and WhatsApp channels, runs a guarded multi-agent triage-to-admission pipeline with Pydantic-validated structured outputs, and streams live dispatch status to a citizen tracking portal.

---

## Architecture Overview

```mermaid
flowchart LR
    C["Citizen Portal (React + TS)"] -->|REST / Audio| G["Multi-Channel Gateway (FastAPI)"]
    T["Twilio (Voice / SMS / WhatsApp)"] -->|Webhooks| G
    G -->|StandardEmergencyEvent| O["Agent Backend Orchestrator (FastAPI)"]
    O --> I["1. Intake & Geocoding"]
    I --> S["2. Security Filter"]
    S --> TV["3. Triage <-> Verifier Loop"]
    TV --> AC["4. Ambulance Classifier"]
    AC --> DH["5. Dispatch & Hospital Matcher (asyncio.gather)"]
    DH --> AF["6. Admission Formalities & Brief"]
    O <-->|Rate Limiter + Circuit Breaker + Retries| LLM["OpenRouter LLM Gateway"]
```

### Pipeline Highlights
- **Concurrent Async Orchestration:** Runs `dispatch` and `hospital_matcher` concurrently via `asyncio.gather`, streaming per-agent progress over Server-Sent Events (`POST /incident/stream`).
- **7-Stage Core Pipeline + Security Guardrail:** Modular agents in `agent-backend/agents/` cover `intake`, `security_filter`, `triage`, `verifier` (with a bounded 1-retry disagreement loop), `ambulance_classifier`, `dispatch`, `hospital_matcher`, and `admission_formalities`.
- **LLM Gateway Guardrails:** All model calls route through a single async chokepoint (`llm_gateway.py`) enforced by a token-bucket `RateLimiter`, a 3-failure `CircuitBreaker`, `tenacity` exponential-backoff retries, input sanitization, and deterministic rule-based fallbacks.
- **Confidence-Based Human Escalation:** Automatically sets `requires_human_review: true` whenever any agent confidence drops below `0.5` or the `triage`/`verifier` disagreement loop remains unresolved after retry.

---

## Repository Structure

```text
Aegis-Main/
├── agent-backend/          # FastAPI multi-agent orchestrator, LLM gateway, guardrails & pytest suite
│   ├── agents/             # Modular pipeline agents (intake through admission_formalities)
│   ├── data/               # Reference hospital & ambulance dataset and lookup store
│   ├── guardrails/         # Rate limiter, circuit breaker, and input sanitizer
│   ├── models/             # Strict Pydantic v2 input, agent result, and output schemas
│   ├── scripts/            # End-to-end and live diagnostic verification scripts
│   ├── tests/              # Unit and orchestrator test suite (pytest)
│   ├── llm_gateway.py      # Centralized OpenRouter async client with resilience layers
│   ├── orchestrator.py     # Streaming and batch async pipeline coordinator
│   └── main.py             # FastAPI service (/health, /incident, /incident/stream)
├── gateway/                # Multi-channel intake gateway (Web, Voice, SMS, WhatsApp)
│   ├── adapters/           # Channel-specific payload adapters + Sarvam AI speech helper
│   ├── normalizer/         # Converts channel payloads into StandardEmergencyEvent
│   ├── dispatcher/         # Async/background event forwarding to agent-backend
│   └── main.py             # Gateway FastAPI server
├── citizen-portal/         # React + TypeScript + Vite citizen UI with Leaflet map & PDF export
├── docs/                   # Architecture deep dive and API reference
├── CONTRIBUTING.md         # Contribution and testing workflow
└── LICENSE                 # MIT License
```

---

## Tech Stack

- **Agent Backend:** Python 3.11+, FastAPI, Uvicorn, Pydantic v2, `asyncio`, `httpx`, `tenacity`, OpenRouter API, `pytest`
- **Intake Gateway:** FastAPI, Twilio (Voice, SMS, WhatsApp webhooks), Sarvam AI speech transcription/translation
- **Citizen Portal:** React 19, TypeScript, Vite, Tailwind CSS, Leaflet (`react-leaflet`), Framer Motion, jsPDF

---

## Quick Start

### 1. Start the Agent Backend
```bash
cd agent-backend
python -m venv .venv
# Windows: .venv\Scripts\activate | macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```

### 2. Start the Multi-Channel Gateway
```bash
cd gateway
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 3. Start the Citizen Portal
```bash
cd citizen-portal
npm install
npm run dev
```

---

## Running Tests

```bash
cd agent-backend
pytest
```

Additional documentation is available in [docs/architecture.md](docs/architecture.md) and [docs/api.md](docs/api.md).

---

## Author

**Kaushal Patil** · [GitHub](https://github.com/Kaushalpatil301) · [kaushalpatil301@gmail.com](mailto:kaushalpatil301@gmail.com)

## License

Distributed under the [MIT License](LICENSE).
