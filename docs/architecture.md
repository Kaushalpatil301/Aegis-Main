# AEGIS Architecture

## 1. End-to-End Request Flow

1. **Multi-Channel Ingestion (`gateway/`):**
   Requests arrive from the web portal (`/adapters/web`, `/adapters/web/transcribe`), Twilio SMS (`/adapters/sms`), Twilio Voice (`/adapters/voice`), or WhatsApp (`/adapters/whatsapp`).
2. **Normalization (`gateway/normalizer/`):**
   Each adapter maps its channel-specific payload into a unified `StandardEmergencyEvent` containing caller metadata, location, and multimodal transcripts/text.
3. **Orchestration (`agent-backend/orchestrator.py`):**
   `process_incident_stream` coordinates agent execution and yields `AgentResult` updates in real time before emitting `FinalOutput`:
   - **Intake (`agents/intake.py`):** Consolidates multimodal inputs and resolves location coordinates.
   - **Security Filter (`agents/security_filter.py`):** Screens incoming reports for spam, abuse, or prompt-injection attempts (`is_rejected: true` short-circuits downstream dispatch).
   - **Triage ↔ Verifier Loop (`agents/triage.py`, `agents/verifier.py`):** Assigns a `1–10` severity score and cross-validates it. Disagreements trigger at most **one** retry; unresolved disagreements set `requires_human_review = true`.
   - **Ambulance Classifier (`agents/ambulance_classifier.py`):** Determines unit class (`BLS`, `ALS`, `trauma`, `neonatal`) and required equipment.
   - **Parallel Dispatch & Hospital Matching (`agents/dispatch.py`, `agents/hospital_matcher.py`):** Executed concurrently with `asyncio.gather` to select the optimal ambulance and receiving hospital with ETA and distance estimates.
   - **Admission Formalities (`agents/admission_formalities.py`):** Generates structured hospital pre-registration data and a concise dispatcher brief.

---

## 2. LLM Gateway & Resilience Invariants

All LLM calls pass through `agent-backend/llm_gateway.py`:

1. **Input Sanitization (`guardrails/sanitizer.py`):** Cleans and bounds untrusted caller text before model prompts are built.
2. **Token-Bucket Rate Limiter (`guardrails/rate_limiter.py`):** Enforces burst capacity (`100.0`) and steady refill (`5.0` tokens/sec).
3. **Circuit Breaker (`guardrails/circuit_breaker.py`):** Opens after `3` consecutive failures and stays open for a `30.0s` cooldown window to prevent cascading latency.
4. **Transport Retries (`tenacity`):** Applies exponential backoff with jitter (`max_attempts = 2`) on `5xx`, timeout, network, or JSON parse failures.
5. **Deterministic Fallbacks:** When `LLMGatewayError` is raised, individual agents catch the exception and fall back to rule-based scoring/classification so emergency routing remains available.

---

## 3. Escalation & Auditability

- Every `AgentResult` records its output payload, confidence score, and timing inside `FinalOutput.agent_trace`.
- `FinalDecision.requires_human_review` becomes `true` if any agent returns `confidence < 0.5` or if the `Verifier` still disagrees with `Triage` after the bounded retry.
