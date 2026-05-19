import numpy as np
from typing import Dict, List
from app.core.constants import BASELINES
import random
import time

class SyntheticTelemetrySimulator:
    @staticmethod
    def generate_batch(machine_id: str, n_samples: int = 50, scenario: str = "normal") -> List[Dict]:
        """
        Generate synthetic telemetry data for predictive maintenance testing.
        Scenarios: 'normal', 'degradation', 'critical_spike'
        """
        bl = BASELINES.get(machine_id, {'temperature': 65.0, 'pressure': 120.0, 'vibration': 2.5})
        rng = np.random.default_rng(int(time.time()))
        
        temps = rng.normal(bl['temperature'], bl['temperature'] * 0.02, n_samples)
        pressures = rng.normal(bl['pressure'], bl['pressure'] * 0.02, n_samples)
        vibrations = rng.normal(bl['vibration'], bl['vibration'] * 0.02, n_samples)

        if scenario == "degradation":
            # Linear degradation over the samples
            temps += np.linspace(0, bl['temperature'] * 0.15, n_samples)
            vibrations += np.linspace(0, bl['vibration'] * 0.25, n_samples)
        elif scenario == "critical_spike":
            # Add sudden spike at the end
            spike_idx = int(n_samples * 0.8)
            pressures[spike_idx:] += bl['pressure'] * 0.4
            vibrations[spike_idx:] += bl['vibration'] * 0.6

        data = []
        for i in range(n_samples):
            data.append({
                "id": machine_id,
                "type": "Simulated",
                "temperature": float(temps[i]),
                "pressure": float(pressures[i]),
                "vibration": float(vibrations[i]),
                "status": "online",
                "timestamp": time.time() - (n_samples - i)
            })
            
        return data

telemetry_simulator = SyntheticTelemetrySimulator()
