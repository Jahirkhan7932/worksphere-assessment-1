from fastapi.testclient import TestClient
from analytics_api import app

client = TestClient(app)

# Test 1: Health Check (No Auth)
def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "OK", "service": "analytics"}

# Test 2: Unauthorized Access (No Key)
def test_analytics_no_auth():
    response = client.post("/api/v1/analytics/workload", json={"tasks": []})
    assert response.status_code == 403
    assert response.json()["detail"] == "Invalid Service Key"

# Test 3: Authorized Access (With Key)
def test_analytics_success():
    headers = {"X-Service-Key": "my-super-secret-analytics-key"}
    payload = {
        "tasks": [
            {"id": "1", "status": "done", "cycle_time_days": 2.0},
            {"id": "2", "status": "done", "cycle_time_days": 4.0},
            {"id": "3", "status": "in_progress", "cycle_time_days": 0}
        ]
    }
    response = client.post("/api/v1/analytics/workload", json=payload, headers=headers)
    
    assert response.status_code == 200
    assert response.json()["status"] == "success"
    assert response.json()["metrics"]["total_tasks"] == 3
    assert response.json()["metrics"]["completed_tasks"] == 2
    assert response.json()["metrics"]["average_cycle_time_days"] == 3.0