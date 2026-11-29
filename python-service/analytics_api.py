from fastapi import FastAPI, Depends, HTTPException, Security
from fastapi.security import APIKeyHeader
from pydantic import BaseModel
from typing import List

app = FastAPI(title="WorkSphere Analytics Service")

# Service Authentication Setup
API_KEY_NAME = "X-Service-Key"
api_key_header = APIKeyHeader(name=API_KEY_NAME, auto_error=False)
SECRET_SERVICE_KEY = "my-super-secret-analytics-key"

def verify_service_key(api_key: str = Security(api_key_header)):
    if api_key != SECRET_SERVICE_KEY:
        raise HTTPException(status_code=403, detail="Invalid Service Key")
    return api_key

# Data Models (Pydantic Validation)
class Task(BaseModel):
    id: str
    status: str
    cycle_time_days: float

class WorkloadRequest(BaseModel):
    tasks: List[Task]

# Health Check Endpoint (No Auth required)
@app.get("/health")
def health_check():
    return {"status": "OK", "service": "analytics"}

# Protected Analytics Endpoint
@app.post("/api/v1/analytics/workload")
def calculate_workload(payload: WorkloadRequest, api_key: str = Depends(verify_service_key)):
    total_tasks = len(payload.tasks)
    completed_tasks = sum(1 for t in payload.tasks if t.status == "done")
    
    total_cycle_time = sum(t.cycle_time_days for t in payload.tasks if t.status == "done")
    avg_cycle_time = total_cycle_time / completed_tasks if completed_tasks > 0 else 0

    return {
        "status": "success",
        "metrics": {
            "total_tasks": total_tasks,
            "completed_tasks": completed_tasks,
            "average_cycle_time_days": round(avg_cycle_time, 2)
        }
    }