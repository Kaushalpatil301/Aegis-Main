# Multi-Channel Emergency Gateway

FastAPI intake gateway serving as the unified entry point for **AEGIS** across Web, Voice, SMS, and WhatsApp channels.

## Components
- **`adapters/`:** Channel-specific adapters (`web`, `sms`, `voice`, `whatsapp`) implementing `BaseAdapter`, plus `web/sarvam.py` for multilingual speech transcription and dispatcher replies.
- **`normalizer/`:** Converts channel payloads into a canonical `StandardEmergencyEvent`.
- **`dispatcher/`:** Forwards standardized events to the downstream `agent-backend` service and stores tracking results.

## Endpoints
- `GET /tracking/{event_id}` — Fetch live trace and map state
- `POST /emergency` — Unified `StandardEmergencyEvent` intake
- `POST /adapters/web` & `POST /adapters/web/transcribe` — Web form and voice-upload intake
- `POST /adapters/sms` — Twilio SMS webhook
- `POST /adapters/voice` & `POST /adapters/voice/record` — Twilio interactive voice intake
- `POST /adapters/whatsapp` — Twilio WhatsApp webhook

## Running Locally
```bash
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```
