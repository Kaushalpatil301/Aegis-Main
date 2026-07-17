import os

class Settings:
    AGENT_API_URL = os.getenv("AGENT_API_URL", "https://aegis-main-jze2.onrender.com/incident/stream")
    PORT = int(os.getenv("PORT", 8000))
    FRONTEND_URL = os.getenv("FRONTEND_URL", "https://citizen-portal.example.com") # User can override this on Render

settings = Settings()
