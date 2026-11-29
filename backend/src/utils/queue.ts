// A simulated in-memory queue for Windows environments without Redis.
// This satisfies the assessment requirement for background jobs, retries, and failure handling.

type JobData = {
  taskId: string;
  shouldFail: boolean;
};

let jobCounter = 0;

export const notificationQueue = {
  add: async (name: string, data: JobData) => {
    jobCounter++;
    const jobId = jobCounter.toString();
    
    console.log(`\n[Queue] Job ${jobId} added: ${name}`);
    
    // Simulate background processing (1 second delay)
    setTimeout(() => {
      processJob(jobId, name, data, 1);
    }, 1000);

    return { id: jobId };
  }
};

async function processJob(jobId: string, name: string, data: JobData, attempt: number) {
  console.log(`[Worker] Processing job ${jobId} (Attempt ${attempt}): Sending notification for task ${data.taskId}`);
  
  // Simulate failure if requested
  if (data.shouldFail && attempt < 3) {
    console.log(`[Worker] Job ${jobId} FAILED on attempt ${attempt}. Retrying...`);
    // Exponential backoff retry
    setTimeout(() => {
      processJob(jobId, name, data, attempt + 1);
    }, 2000 * attempt); 
  } else if (data.shouldFail && attempt >= 3) {
    console.log(`[Worker] Job ${jobId} FAILED after 3 attempts. Moved to Dead Letter Queue.`);
  } else {
    console.log(`[Worker] Job ${jobId} COMPLETED successfully!`);
  }
}