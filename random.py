import random
import time
import json
from datetime import datetime

def simulate_truck_data(truck_id):
    data = {
        "truck_id": truck_id,
        "timestamp": datetime.utcnow().isoformat(),
        "location": {
            "lat":  -23.6975 + random.uniform(-0.001, 0.001),  # Example mining site in Brazil
            "lon": -46.6890 + random.uniform(-0.001, 0.001)
        },
        "speed_kmh": round(random.uniform(0, 40), 2),
        "fuel_percent": round(random.uniform(10, 100), 2),
        "engine_temp_c": round(random.uniform(70, 110), 1),
        "load_tons": round(random.choice([0, 50, 150, 300]), 1),
        "tire_pressure_psi": round(random.uniform(90, 120), 1),
        "vibration_g": round(random.uniform(0, 5), 2),
        "status": random.choice(["Idle", "Moving", "Loading", "Unloading"])
    }
    return data

# Simulate continuous streaming
while True:
    truck_data = simulate_truck_data("Truck-01")
    print(json.dumps(truck_data))
    time.sleep(2)
