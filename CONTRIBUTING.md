# Contributing to AEGIS

Thank you for your interest in contributing to AEGIS!

## Development Workflow
1. Create a feature branch from `main`.
2. Keep agent inputs/outputs strictly typed using the Pydantic v2 models in `agent-backend/models/`.
3. Route all external LLM calls through `agent-backend/llm_gateway.py` so rate limiting, circuit breaking, and retries remain centralized.
4. Run the test suite before opening a pull request:
   ```bash
   cd agent-backend
   pytest
   ```
5. For frontend changes in `citizen-portal/`, verify type-checking and linting pass:
   ```bash
   cd citizen-portal
   npm run lint
   npm run build
   ```
