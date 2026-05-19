import numpy as np
from models.isolation_forest import AdvancedIsolationForest
from training.persistence import ModelPersistence
from app.core.constants import BASELINES

class TrainingPipeline:
    def __init__(self):
        pass

    def generate_synthetic_data(self, machine_id: str, n_samples: int = 500) -> np.ndarray:
        bl = BASELINES.get(machine_id)
        if not bl:
            # Default baseline if not found
            bl = {'temperature': 65.0, 'pressure': 120.0, 'vibration': 2.5}
            
        rng = np.random.default_rng(42)
        normal_data = np.column_stack([
            rng.normal(bl['temperature'], bl['temperature'] * 0.05, n_samples),
            rng.normal(bl['pressure'],    max(bl['pressure'] * 0.05, 0.5), n_samples),
            rng.normal(bl['vibration'],   bl['vibration'] * 0.05, n_samples),
        ])
        return normal_data

    def run_pipeline(self):
        trained_machines = []
        for machine_id in BASELINES.keys():
            print(f"[Training Pipeline] Generating data for {machine_id}...")
            data = self.generate_synthetic_data(machine_id)
            
            print(f"[Training Pipeline] Training Isolation Forest for {machine_id}...")
            model = AdvancedIsolationForest()
            model.fit(data)
            
            ModelPersistence.save_model(model, machine_id)
            trained_machines.append(machine_id)
            
        return trained_machines

# Global singleton
training_pipeline = TrainingPipeline()
