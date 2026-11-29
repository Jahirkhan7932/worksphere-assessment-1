import json
from activity_processor import process_activity_stream

def main():
    file_path = "sample_activity.csv"
    print(f"Processing {file_path}...")
    
    try:
        metrics = process_activity_stream(file_path)
        
        print("\n--- Productivity Metrics ---")
        print(json.dumps(metrics, indent=2))
        
        print("\nSuccess! Data processed without loading entire file into memory.")
        
    except ValueError as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    main()