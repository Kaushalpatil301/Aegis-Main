# AEGIS API Reference

## Agent Backend (`agent-backend/main.py`)

### `GET /health`
Verifies service health and store readiness.

**Response (`200 OK`):**
```json
{
  "status": "ok",
  "mock_store_loaded": true
}
```

### `POST /incident`
Processes a multimodal `IncidentInput` payload and returns the complete `FinalOutput`.

**Request Body:**
```json
{
  "incident_id": "inc-1042",
  "input_sources": {
    "text": "Severe chest pain and shortness of breath near Bandra Station",
    "audio_transcript": null,
    "image_refs": [],
    "call_transcript": null
  },
  "caller_location": {
    "lat": 19.0544,
    "lng": 72.8402,
    "raw_text": "Bandra West, Mumbai"
  },
  "caller_meta": {
    "name": "Aarav Sharma",
    "phone": "+919820012345"
  }
}
```

**Response (`200 OK`):** Returns `FinalOutput` containing `final_decision` (`severity_score`, `ambulance`, `hospital`, `is_rejected`, `rejection_reason`, `requires_human_review`), `agent_trace`, `hospital_admission_report`, `human_readable_brief`, and `map_data`.

### `POST /incident/stream`
Streams intermediate `AgentResult` objects and the terminal `FinalOutput` over Server-Sent Events (`text/event-stream`).

---

## Multi-Channel Gateway (`gateway/main.py`)

| Method & Path | Channel / Purpose | Description |
| :--- | :--- | :--- |
| `GET /tracking/{event_id}` | Tracking | Returns the latest processing status, `agent_trace`, and `map_data` for an incident. |
| `POST /emergency` | Unified Intake | Accepts a `StandardEmergencyEvent` and dispatches it asynchronously to `agent-backend`. |
| `POST /adapters/web` | Web Portal | Normalizes `WebRequestPayload` and queues dispatch. |
| `POST /adapters/web/transcribe` | Web Voice | Accepts an audio upload, transcribes/translates via Sarvam AI, and returns transcript + sentiment. |
| `POST /adapters/sms` | Twilio SMS | Parses Twilio SMS webhook form data and returns TwiML tracking confirmation. |
| `POST /adapters/voice` | Twilio Voice | Starts an interactive Twilio `<Gather>` speech prompt. |
| `POST /adapters/voice/record` | Twilio Voice | Normalizes spoken emergency input, dispatches event, and speaks AI reply. |
| `POST /adapters/whatsapp` | Twilio WhatsApp | Normalizes incoming WhatsApp payload and replies with a tracking link. |
