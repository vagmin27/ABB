from app.core.constants import BASELINES
from app.utils.calculations import calculate_deviation

class DeterministicFallback:
    @staticmethod
    def evaluate(item) -> dict:
        """
        Rule-based deterministic engine used when AI confidence is too low.
        """
        baseline = BASELINES.get(item.id)
        if not baseline:
            # Fallback for unknown machines
            return {
                "ai_status": "Normal",
                "severity_score": 1,
                "anomaly_source": "none",
                "confidence_score": 1.0, # 100% confident because it's deterministic
                "failure_probability": 0.0,
                "is_anomaly": False,
                "mode_used": "RULE_ENGINE"
            }

        dev_temp = calculate_deviation(item.temperature, baseline['temperature'])
        dev_press = calculate_deviation(item.pressure, baseline['pressure'])
        dev_vib = calculate_deviation(item.vibration, baseline['vibration'])
        
        max_dev = max(dev_temp, dev_press, dev_vib)

        # Hardcoded rule thresholds
        is_anomaly = False
        ai_status = "Normal"
        severity_score = 1
        
        if max_dev > 0.25:
            is_anomaly = True
            ai_status = "Critical"
            severity_score = 85
        elif max_dev > 0.15:
            is_anomaly = True
            ai_status = "Warning"
            severity_score = 55
            
        failure_probability = severity_score / 100.0 * 1.5

        if max_dev == dev_temp:
            anomaly_source = 'temperature'
        elif max_dev == dev_vib:
            anomaly_source = 'vibration'
        else:
            anomaly_source = 'pressure'

        return {
            "ai_status": ai_status,
            "severity_score": severity_score,
            "anomaly_source": anomaly_source if is_anomaly else "none",
            "confidence_score": 1.0,
            "failure_probability": min(1.0, failure_probability),
            "is_anomaly": is_anomaly,
            "mode_used": "RULE_ENGINE"
        }
