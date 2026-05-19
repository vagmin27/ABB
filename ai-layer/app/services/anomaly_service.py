import numpy as np
from sklearn.ensemble import IsolationForest
from app.core.constants import BASELINES
from app.utils.calculations import calculate_deviation
from app.services.copilot_service import generate_copilot_recommendation
from typing import List, Dict

class AnomalyDetectionService:
    def __init__(self):
        self.models = {}
        self.train_models()

    def train_models(self):
        for machine_id, bl in BASELINES.items():
            rng = np.random.default_rng(42)
            n_samples = 500
            normal_data = np.column_stack([
                rng.normal(bl['temperature'], bl['temperature'] * 0.05, n_samples),
                rng.normal(bl['pressure'],    max(bl['pressure'] * 0.05, 0.5), n_samples),
                rng.normal(bl['vibration'],   bl['vibration'] * 0.05, n_samples),
            ])
            model = IsolationForest(
                contamination=0.05,
                random_state=42,
                n_estimators=100,
            )
            model.fit(normal_data)
            self.models[machine_id] = model
        print(f"[AI Engine] Isolation Forest models trained for {list(self.models.keys())}")

    def evaluate_telemetry(self, item) -> Dict:
        baseline = BASELINES.get(item.id)
        model = self.models.get(item.id)
        
        if not baseline or not model:
            return {
                **item.model_dump(),
                "ai_status": "Normal",
                "severity_score": 1,
                "anomaly_source": "none",
                "copilot": None,
                "confidence_score": 0.0,
                "failure_probability": 0.0,
                "is_anomaly": False
            }
        
        # Isolation Forest Anomaly Detection
        features = np.array([[item.temperature, item.pressure, item.vibration]])
        anomaly_score_raw = model.decision_function(features)[0]
        is_anomaly = bool(model.predict(features)[0] == -1)
        
        # Convert raw score to 1-100 severity
        normalized = max(0, min(1, (0.3 - anomaly_score_raw) / 0.8))
        severity_score = int(1 + normalized * 99)
        severity_score = max(1, min(100, severity_score))

        # Confidence Score: Based on distance from decision boundary (0 is boundary)
        # Closer to 0 means lower confidence. Far from 0 means higher confidence.
        distance = abs(anomaly_score_raw)
        confidence_score = float(min(1.0, max(0.1, distance / 0.15)))

        # Failure Probability: Correlated to severity
        failure_probability = float(min(1.0, severity_score / 100.0 * 1.2))
        
        # Deviation Analysis
        dev_temp = calculate_deviation(item.temperature, baseline['temperature'])
        dev_press = calculate_deviation(item.pressure, baseline['pressure'])
        dev_vib = calculate_deviation(item.vibration, baseline['vibration'])
        max_dev = max(dev_temp, dev_press, dev_vib)
        
        # Status Classification
        if is_anomaly and severity_score >= 70:
            ai_status = 'Critical'
        elif is_anomaly or severity_score >= 45:
            ai_status = 'Warning'
        else:
            ai_status = 'Normal'
        
        # Determine which metric is the anomaly source
        if max_dev == dev_temp:
            anomaly_source = 'temperature'
        elif max_dev == dev_vib:
            anomaly_source = 'vibration'
        else:
            anomaly_source = 'pressure'
        
        # AI Copilot Recommendation
        copilot = None
        if ai_status != 'Normal':
            copilot = generate_copilot_recommendation(item.id, dev_temp, dev_press, dev_vib)
        
        return {
            **item.model_dump(),
            "ai_status": ai_status,
            "severity_score": severity_score,
            "anomaly_source": anomaly_source,
            "copilot": copilot,
            "confidence_score": confidence_score,
            "failure_probability": failure_probability,
            "is_anomaly": is_anomaly
        }

anomaly_service = AnomalyDetectionService()
