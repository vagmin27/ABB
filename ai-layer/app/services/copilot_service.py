from app.core.constants import COPILOT_KB, BASELINES

def generate_copilot_recommendation(machine_id: str, temp_dev: float, press_dev: float, vib_dev: float):
    """Generate contextual AI recommendation based on which metrics are deviating."""
    kb = COPILOT_KB.get(machine_id)
    if not kb:
        return {"recommendation": "No knowledge base available.", "failure_mode": "Unknown", "probability": 50}
    
    anomaly_count = sum([temp_dev > 0.15, press_dev > 0.15, vib_dev > 0.15])
    
    if anomaly_count >= 2:
        return {
            "recommendation": kb['compound'],
            "failure_mode": kb['failure_mode'],
            "probability": kb['probability'],
        }
    
    # Find the dominant anomaly
    if temp_dev > press_dev and temp_dev > vib_dev:
        direction = 'high_temp'
    elif vib_dev > press_dev:
        direction = 'high_vibration'
    else:
        direction = 'high_pressure' if press_dev > 0 else 'low_pressure'
    
    return {
        "recommendation": kb[direction],
        "failure_mode": kb['failure_mode'],
        "probability": min(kb['probability'], int(50 + max(temp_dev, press_dev, vib_dev) * 100)),
    }
