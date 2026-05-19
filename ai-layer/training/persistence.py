import os
import joblib
from typing import Optional

MODELS_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "saved_models")

class ModelPersistence:
    @staticmethod
    def save_model(model, machine_id: str):
        if not os.path.exists(MODELS_DIR):
            os.makedirs(MODELS_DIR)
        
        filepath = os.path.join(MODELS_DIR, f"{machine_id}_model.joblib")
        joblib.dump(model, filepath)
        print(f"[Persistence] Model saved to {filepath}")

    @staticmethod
    def load_model(machine_id: str) -> Optional[object]:
        filepath = os.path.join(MODELS_DIR, f"{machine_id}_model.joblib")
        if os.path.exists(filepath):
            return joblib.load(filepath)
        return None
