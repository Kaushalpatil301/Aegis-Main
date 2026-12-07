# AEGIS

Multi-agent asynchronous emergency dispatch pipeline (intake to hospital admission) with Pydantic-validated structured outputs, centralized LLM guardrails, deterministic rule-based fallbacks, and multi-channel intake across Web, Voice, SMS, and WhatsApp.

**Live Gateway:** [aegis-main-1.onrender.com](https://aegis-main-1.onrender.com) · **Agent Backend:** [aegis-main-jze2.onrender.com](https://aegis-main-jze2.onrender.com)  
**Stack:** Python 3.11+ · FastAPI · Pydantic v2 · `asyncio` · `httpx` · `tenacity` · OpenRouter · React 19 · TypeScript · Leaflet · Twilio  
**Docs:** [Architecture](docs/architecture.md) · [API Reference](docs/api.md) · [Gateway Guide](gateway/README.md) · [Citizen Portal](citizen-portal/README.md) · [GitHub About Metadata](.github/ABOUT.md)

---

## Architecture & Flow

```text
Citizen Portal (React + TS + Leaflet) / Twilio (Voice, SMS, WhatsApp)
  └──▶ Multi-Channel Gateway (gateway/main.py)
         └──▶ StandardEmergencyEvent ──▶ Agent Backend Orchestrator (POST /incident/stream)
                │
                ├──▶ 1. Intake Agent (multimodal text/audio/location consolidation)
                ├──▶ 2. Security Filter (prompt-injection & abuse check)
                ├──▶ 3. Triage <-> Verifier Loop (severity 1–10, max 1 retry)
                ├──▶ 4. Ambulance Classifier (BLS / ALS / trauma / neonatal)
                ├──▶ 5. Dispatch + Hospital Matcher (concurrent via asyncio.gather)
                └──▶ 6. Admission Formalities & Brief
                       │
                       ▼
                OpenRouter LLM Gateway (llm_gateway.py):
                  Sanitizer -> Token-Bucket RateLimiter -> CircuitBreaker -> tenacity Retries -> Rule-Based Fallback
```

- **Streaming & Batch Execution:** `process_incident_stream` (`agent-backend/orchestrator.py`) yields `AgentResult` updates over SSE as stages finish and appends every result (reasoning, confidence, latency, source) to `FinalOutput.agent_trace`.
- **Concurrent Routing:** `dispatch` and `hospital_matcher` run in parallel via `asyncio.gather`.
- **Confidence Escalation:** Sets `requires_human_review = true` if any agent returns `confidence < 0.5` or if `verifier` still disagrees with `triage` after its single retry.

---

## Key Engineering Decisions & Trade-offs

- **Centralized LLM Gateway (`llm_gateway.py`) vs. Per-Agent HTTP Calls:** Routing every agent through one chokepoint guarantees consistent enforcement of the token-bucket `RateLimiter` (`5.0/s`, burst `100`), `CircuitBreaker` (`3` failures, `30s` cooldown), and `tenacity` backoff (`2` attempts) across the entire pipeline.
- **Deterministic Fallbacks Over Hard Failures:** Every agent catches `LLMGatewayError` and falls back to rule-based scoring/selection so emergency routing degrades gracefully instead of returning `500` when upstream LLMs throttle or fail.
- **Bounded 1-Retry Triage↔Verifier Loop:** Capping disagreement retries at `1` bounds worst-case dispatch latency and escalates unresolved ambiguity to human dispatchers (`requires_human_review`).
- **Remaining Limitations:** `agent-backend/data/` resolves ambulances and hospitals from a static JSON dataset (`mock_store.py`) and `gateway/dispatcher/agent_api.py` keeps tracking state in memory; persisting dispatch state to PostgreSQL/Redis is required for multi-worker deployments.

---

## Quick Start (Local Setup)

### 1. Clone and Configure Environment
```bash
git clone https://github.com/Kaushalpatil301/AEGIS.git
cd AEGIS/agent-backend
cp .env.example .env     # Set OPENROUTER_API_KEY
```

### 2. Start Agent Backend (Port 8001)
```bash
python -m venv .venv
# Windows: .venv\Scripts\activate | macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```

### 3. Start Multi-Channel Gateway (Port 8000, New Terminal)
```bash
cd ../gateway
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 4. Start Citizen Portal (Port 5173, New Terminal)
```bash
cd ../citizen-portal
npm install
npm run dev
```

---

## Benchmarks / Verification

- **Automated Test Suite (`agent-backend/tests/`):** `81` `pytest` tests across `9` unit and orchestrator modules (`test_intake.py`, `test_triage.py`, `test_verifier.py`, `test_ambulance_classifier.py`, `test_dispatch.py`, `test_hospital_matcher.py`, `test_admission_formalities.py`, `test_main.py`, `test_orchestrator.py`) covering Pydantic validation, sanitizer injection stripping, retry caps, and LLM-failure fallbacks.
- **End-to-End Matrix & Diagnostic Scripts (`agent-backend/scripts/`):** Includes `run_test_matrix.py`, `test_fallback.py`, `test_security.py`, `test_mumbai_e2e.py`, and recorded trace telemetry in `agent-backend/test_matrix.log` capturing per-agent `latency_ms` and confidence scores across multimodal test cases.

```bash
cd agent-backend
python -m pytest tests -v
python scripts/test_fallback.py
```

---

**Author:** Kaushal Patil · [GitHub](https://github.com/Kaushalpatil301) · [kaushalpatil301@gmail.com](mailto:kaushalpatil301@gmail.com) · [MIT License](LICENSE)
