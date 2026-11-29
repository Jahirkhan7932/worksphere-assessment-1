import pytest
import os
from activity_processor import process_activity_stream

def test_process_activity_success(tmp_path):
    # Create a temporary CSV file for testing
    csv_content = """task_id,project_id,assignee,status,due_date,completed_date
T1,P1,Alice,todo,2026-11-25,
T2,P1,Bob,done,2026-11-20,2026-11-19"""
    
    file_path = tmp_path / "test_data.csv"
    file_path.write_text(csv_content, encoding="utf-8")

    # Run the processor
    result = process_activity_stream(str(file_path), "2026-11-29")

    # Assertions
    assert result["total_tasks"] == 2
    assert result["completed_tasks"] == 1
    assert result["overdue_tasks"] == 1 # Alice is overdue
    assert result["assignee_stats"]["Alice"]["overdue"] == 1
    assert result["assignee_stats"]["Bob"]["completed"] == 1

def test_file_not_found_error():
    # Test the failure path: trying to read a file that doesn't exist
    with pytest.raises(ValueError, match="File not found"):
        process_activity_stream("non_existent_file.csv")