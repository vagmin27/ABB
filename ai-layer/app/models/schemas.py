from pydantic import BaseModel

class MachineData(BaseModel):
    id: str
    timestamp: str
    temperature: float
    pressure: float
    vibration: float
