import numpy as np
from typing import Dict
from training.persistence import ModelPersistence
from inference.deterministic_fallback import DeterministicFallback
from explainability.analyzer import ExplanationAnalyzer
from app.core.constants import BASELINES
from app.utils.calculations import calculate_deviation
from app.services.copilot_service import generate_copilot_recommendation

class HybridInferenceEngine:
    def __init__(self):
        # Cache models in memory
        self.models = {}

    def get_model(self, machine_id: str):
        if machine_id not in self.models:
            model = ModelPersistence.load_model(machine_id)
            if model:
                self.models[machine_id] = model
        return self.models.get(machine_id)

    def evaluate_telemetry(self, item) -> Dict:
        model = self.get_model(item.id)
        baseline = BASELINES.get(item.id)

        # Base item dictionary
        base_result = item.model_dump()
        
        if not model or not baseline:
            # Fallback to rule engine if no model found
            fallback_res = DeterministicFallback.evaluate(item)
            base_result.update(fallback_res)
            base_result['copilot'] = self._get_copilot_if_needed(item, base_result['ai_status'], baseline)
            base_result['explainability'] = ExplanationAnalyzer.analyze(item, base_result, baseline)
            return base_result

        # AI Prediction
        features = np.array([[item.temperature, item.pressure, item.vibration]])
        ai_res = model.predict_score(features)
        
        confidence = ai_res['confidence_score']
        
        # Hybrid Logic: Switch to deterministic if confidence is below 0.4
        if confidence < 0.4:
            fallback_res = DeterministicFallback.evaluate(item)
            base_result.update(fallback_res)
        else:
            # Determine source
            dev_temp = calculate_deviation(item.temperature, baseline['temperature'])
            dev_press = calculate_deviation(item.pressure, baseline['pressure'])
            dev_vib = calculate_deviation(item.vibration, baseline['vibration'])
            max_dev = max(dev_temp, dev_press, dev_vib)
            
            anomaly_source = "none"
            if ai_res['is_anomaly']:
                if max_dev == dev_temp: anomaly_source = 'temperature'
                elif max_dev == dev_vib: anomaly_source = 'vibration'
                else: anomaly_source = 'pressure'

            # Status classification
            ai_status = "Normal"
            if ai_res['is_anomaly'] and ai_res['severity_score'] >= 70:
                ai_status = "Critical"
            elif ai_res['is_anomaly'] or ai_res['severity_score'] >= 45:
                ai_status = "Warning"

            failure_prob = float(min(1.0, ai_res['severity_score'] / 100.0 * 1.2))

            base_result.update({
                "ai_status": ai_status,
                "severity_score": ai_res['severity_score'],
                "anomaly_source": anomaly_source,
                "confidence_score": confidence,
                "failure_probability": failure_prob,
                "is_anomaly": ai_res['is_anomaly'],
                "mode_used": "AI_ISOLATION_FOREST"
            })

        # Add copilot and explainability
        base_result['copilot'] = self._get_copilot_if_needed(item, base_result['ai_status'], baseline)
        base_result['explainability'] = ExplanationAnalyzer.analyze(item, base_result, baseline)

        return base_result

    def _get_copilot_if_needed(self, item, status, baseline):
        if status == 'Normal' or not baseline:
            return None
        dev_temp = calculate_deviation(item.temperature, baseline['temperature'])
        dev_press = calculate_deviation(item.pressure, baseline['pressure'])
        dev_vib = calculate_deviation(item.vibration, baseline['vibration'])
        return generate_copilot_recommendation(item.id, dev_temp, dev_press, dev_vib)

hybrid_engine = HybridInferenceEngine()
