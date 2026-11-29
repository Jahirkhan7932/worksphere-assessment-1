import csv
from datetime import datetime

def process_activity_stream(file_path: str, current_date_str: str = "2026-11-29"):
    current_date = datetime.strptime(current_date_str, "%Y-%m-%d")
    
    total_tasks = 0
    completed_tasks = 0
    overdue_tasks = 0
    assignee_stats = {}

    try:
        with open(file_path, mode='r', encoding='utf-8') as file:
            reader = csv.DictReader(file)
            
            for row in reader:
                total_tasks += 1
                assignee = row['assignee']
                
                if assignee not in assignee_stats:
                    assignee_stats[assignee] = {"completed": 0, "overdue": 0}

                status = row['status']
                due_date = datetime.strptime(row['due_date'], "%Y-%m-%d") if row['due_date'] else None
                completed_date = datetime.strptime(row['completed_date'], "%Y-%m-%d") if row['completed_date'] else None

                if status == 'done':
                    completed_tasks += 1
                    assignee_stats[assignee]["completed"] += 1
                    
                    if due_date and completed_date and completed_date > due_date:
                        overdue_tasks += 1
                        assignee_stats[assignee]["overdue"] += 1
                elif due_date and due_date < current_date and status != 'done':
                    overdue_tasks += 1
                    assignee_stats[assignee]["overdue"] += 1

    except FileNotFoundError:
        raise ValueError(f"File not found: {file_path}")
    except Exception as e:
        raise ValueError(f"Error processing file: {str(e)}")

    return {
        "total_tasks": total_tasks,
        "completed_tasks": completed_tasks,
        "overdue_tasks": overdue_tasks,
        "assignee_stats": assignee_stats
    }