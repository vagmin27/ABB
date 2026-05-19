import numpy as np
from sklearn.ensemble import IsolationForest

class AdvancedIsolationForest:
    def __init__(self, contamination=0.05, n_estimators=100, random_state=42):
        self.model = IsolationForest(
            contamination=contamination,
            n_estimators=n_estimators,
            random_state=random_state
        )
        self.is_trained = False

    def fit(self, data: np.ndarray):
        """Fit the model on normal historical data."""
        self.model.fit(data)
        self.is_trained = True
        return self

    def predict_score(self, features: np.ndarray) -> dict:
        """
        Returns raw score, boolean anomaly flag, and normalized severity.
        """
        if not self.is_trained:
            raise ValueError("Model is not trained yet.")
            
        raw_score = self.model.decision_function(features)[0]
        prediction = self.model.predict(features)[0]
        is_anomaly = bool(prediction == -1)

        # Normalize score to 1-100 severity
        normalized = max(0, min(1, (0.3 - raw_score) / 0.8))
        severity_score = int(1 + normalized * 99)
        severity_score = max(1, min(100, severity_score))

        # Confidence Score: distance from decision boundary (0 is boundary)
        distance = abs(raw_score)
        confidence_score = float(min(1.0, max(0.1, distance / 0.15)))

        return {
            "is_anomaly": is_anomaly,
            "raw_score": float(raw_score),
            "severity_score": severity_score,
            "confidence_score": confidence_score
        }
