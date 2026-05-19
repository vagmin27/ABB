def calculate_deviation(actual: float, expected: float) -> float:
    if expected == 0:
        expected = 0.1
    return abs(actual - expected) / expected
