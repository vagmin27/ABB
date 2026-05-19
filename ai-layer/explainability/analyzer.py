from typing import Dict
from app.utils.calculations import calculate_deviation

class ExplanationAnalyzer:
    @staticmethod
    def analyze(item, current_state: Dict, baseline: Dict) -> Dict:
        """
        Generates Explainable AI (XAI) outputs for the frontend.
        """
        if current_state['ai_status'] == 'Normal' or not baseline:
            return {
                "root_cause": "None",
                "anomalies": []
            }

        anomalies = []
        
        # Analyze Temperature
        dev_temp = calculate_deviation(item.temperature, baseline['temperature'])
        if dev_temp > 0.1:
            anomalies.append({
                "metric": "temperature",
                "deviation_pct": round(dev_temp * 100, 1),
                "reason": f"Temperature deviated by {round(dev_temp * 100, 1)}% from baseline."
            })

        # Analyze Pressure
        dev_press = calculate_deviation(item.pressure, baseline['pressure'])
        if dev_press > 0.1:
            anomalies.append({
                "metric": "pressure",
                "deviation_pct": round(dev_press * 100, 1),
                "reason": f"Pressure deviated by {round(dev_press * 100, 1)}% from baseline."
            })

        # Analyze Vibration
        dev_vib = calculate_deviation(item.vibration, baseline['vibration'])
        if dev_vib > 0.1:
            anomalies.append({
                "metric": "vibration",
                "deviation_pct": round(dev_vib * 100, 1),
                "reason": f"Vibration deviated by {round(dev_vib * 100, 1)}% from baseline."
            })

        source = current_state.get('anomaly_source', 'unknown')
        root_cause = "Unknown anomaly pattern detected."
        
        if source == 'temperature':
            root_cause = f"High thermal stress detected in {item.id}."
        elif source == 'vibration':
            root_cause = f"Excessive mechanical vibration indicating wear in {item.id}."
        elif source == 'pressure':
            root_cause = f"Abnormal pressure levels suggesting fluid/gas flow issues in {item.id}."

        return {
            "root_cause": root_cause,
            "anomalies": anomalies
        }
