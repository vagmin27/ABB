BASELINES = {
    'PUMP_01':      {'temperature': 65, 'pressure': 120, 'vibration': 2.5},
    'VALVE_A':      {'temperature': 45, 'pressure': 80,  'vibration': 1.2},
    'MOTOR_02':     {'temperature': 80, 'pressure': 0.1, 'vibration': 5.0},
    'COMPRESSOR_B': {'temperature': 70, 'pressure': 200, 'vibration': 3.5},
}

COPILOT_KB = {
    'PUMP_01': {
        'high_temp': "Coolant flow may be restricted. Check cooling jacket and flush inlet strainer.",
        'high_vibration': "Likely cavitation or impeller imbalance. Reduce discharge pressure and inspect impeller.",
        'high_pressure': "Discharge valve may be partially closed. Verify valve position and check for blockage.",
        'low_pressure': "Possible suction leak or low reservoir level. Check NPSH and prime the pump.",
        'compound': "Multiple anomalies suggest bearing degradation. Initiate controlled shutdown of PUMP_01 and schedule bearing replacement.",
        'failure_mode': "Cavitation-induced seal failure",
        'probability': 85,
    },
    'VALVE_A': {
        'high_temp': "Excessive friction in valve stem. Inspect packing gland and apply lubrication.",
        'high_vibration': "Flow-induced vibration detected. Check for partially open position causing turbulence.",
        'high_pressure': "Downstream blockage causing back-pressure. Inspect downstream piping.",
        'low_pressure': "Valve may be stuck open. Check actuator signal and positioner feedback.",
        'compound': "Stem seizure imminent. Switch to bypass valve and schedule VALVE_A maintenance.",
        'failure_mode': "Stem seizure due to thermal expansion",
        'probability': 78,
    },
    'MOTOR_02': {
        'high_temp': "Winding insulation degrading. Reduce load by 15% and monitor stator temperature.",
        'high_vibration': "Rotor imbalance or misalignment detected. Check coupling alignment and bearing condition.",
        'high_pressure': "N/A for motor — pressure reading may be from coupled equipment.",
        'low_pressure': "N/A for motor.",
        'compound': "88% probability of bearing failure. Initiate emergency shutdown of MOTOR_02 and inspect rotor bearings immediately.",
        'failure_mode': "Bearing seizure from thermal overload",
        'probability': 88,
    },
    'COMPRESSOR_B': {
        'high_temp': "Discharge temperature exceeding limits. Check intercooler performance and gas composition.",
        'high_vibration': "Surge condition possible. Adjust inlet guide vanes and verify anti-surge control.",
        'high_pressure': "Discharge pressure above setpoint. Open blowoff valve and check pressure regulator.",
        'low_pressure': "Suction filter may be clogged. Inspect inlet filtration system.",
        'compound': "Compressor surge imminent. Reduce speed, open recirculation valve, and prepare for controlled shutdown.",
        'failure_mode': "Compressor surge leading to blade damage",
        'probability': 82,
    },
}
