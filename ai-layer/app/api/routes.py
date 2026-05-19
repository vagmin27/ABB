from fastapi import APIRouter, BackgroundTasks
from typing import List, Dict
from app.models.schemas import MachineData
from inference.engine import hybrid_engine
from training.pipeline import training_pipeline
from simulators.telemetry_gen import telemetry_simulator

router = APIRouter()

@router.post("/evaluate")
def evaluate_telemetry(data: List[MachineData]):
    evaluated_data = []
    for item in data:
        evaluated_item = hybrid_engine.evaluate_telemetry(item)
        evaluated_data.append(evaluated_item)
    return evaluated_data

@router.post("/train")
def train_models(background_tasks: BackgroundTasks):
    """Triggers the training pipeline."""
    background_tasks.add_task(training_pipeline.run_pipeline)
    return {"status": "Training started in background"}

@router.get("/maintenance/{machine_id}")
def predictive_maintenance(machine_id: str):
    # In a fully deployed system, this queries the failure probability from the engine's last run
    # For demonstration, we simulate data and evaluate
    sim_data = telemetry_simulator.generate_batch(machine_id, n_samples=1, scenario="degradation")
    # Wrap dict to MachineData model
    model_data = MachineData(**sim_data[0])
    eval_res = hybrid_engine.evaluate_telemetry(model_data)
    
    return {
        "machine_id": machine_id,
        "estimated_days_to_failure": max(1, int((1.0 - eval_res.get('failure_probability', 0.5)) * 100)),
        "recommended_action": "Schedule routine maintenance" if eval_res.get('failure_probability', 0) > 0.5 else "None required",
        "maintenance_priority": "High" if eval_res.get('failure_probability', 0) > 0.7 else "Medium",
        "last_anomaly_score": eval_res.get('severity_score', 0) / 100.0,
        "explainability": eval_res.get('explainability', {})
    }

@router.get("/simulate/{machine_id}")
def simulate_telemetry(machine_id: str, scenario: str = "normal"):
    """Generate synthetic telemetry batches for testing."""
    return telemetry_simulator.generate_batch(machine_id, n_samples=10, scenario=scenario)

@router.get("/health")
def health():
    return {
        "status": "ok", 
        "models_loaded": list(hybrid_engine.models.keys()), 
        "engine": "Hybrid_IsolationForest_Deterministic"
    }
