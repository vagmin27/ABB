const MACHINES = [
  { id: 'PUMP_01', type: 'pump', baseTemp: 65, basePressure: 120, baseVibration: 2.5 },
  { id: 'VALVE_A', type: 'valve', baseTemp: 45, basePressure: 80, baseVibration: 1.2 },
  { id: 'MOTOR_02', type: 'motor', baseTemp: 80, basePressure: 0, baseVibration: 5.0 },
  { id: 'COMPRESSOR_B', type: 'compressor', baseTemp: 70, basePressure: 200, baseVibration: 3.5 },
];

module.exports = {
  MACHINES,
};
