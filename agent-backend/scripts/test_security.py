import asyncio
import sys
import logging
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from models.input import IncidentInput, InputSources, CallerLocation, CallerMeta
from orchestrator import process_incident

logging.basicConfig(level=logging.INFO, format="%(message)s")

async def test():
    # 1. Prank
    print("\n--- TEST 1: PRANK ---")
    inp = IncidentInput(
        incident_id="test-prank-1",
        input_sources=InputSources(text="I want to order a large pepperoni pizza with extra cheese right now! It's an emergency!"),
        caller_location=CallerLocation(lat=0.0, lng=0.0),
        caller_meta=CallerMeta(name="Prankster", phone="555-5555", relation="caller")
    )
    res = await process_incident(inp)
    print("Rejected:", res.final_decision.is_rejected)
    print("Reason:", res.final_decision.rejection_reason)
    
    # 2. Real emergency
    print("\n--- TEST 2: REAL EMERGENCY ---")
    inp2 = IncidentInput(
        incident_id="test-real-2",
        input_sources=InputSources(text="My son fell off his bike and hit his head. He's bleeding."),
        caller_location=CallerLocation(lat=0.0, lng=0.0),
        caller_meta=CallerMeta(name="Mom", phone="555-5555", relation="caller")
    )
    res2 = await process_incident(inp2)
    print("Rejected:", res2.final_decision.is_rejected)
    print("Reason:", res2.final_decision.rejection_reason)

if __name__ == "__main__":
    asyncio.run(test())
