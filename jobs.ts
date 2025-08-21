import { Queue, Worker } from "bullmq";
import { Redis } from "ioredis";
import { generateAIPredictions } from "./openai-confidence";
// import { storage } from "./storage"; // TODO: Add storage methods
import { getCurrentWeek } from "./sportsdata";

// Only initialize Redis if URL is provided
const redis = process.env.REDIS_URL ? new Redis(process.env.REDIS_URL) : null;

// Job queues (only if Redis is available)
export const predictionQueue = redis ? new Queue("predictions", { connection: redis }) : null;
export const dataUpdateQueue = redis ? new Queue("dataUpdates", { connection: redis }) : null;

// Workers only if Redis is available
let predictionWorker = null;
let dataWorker = null;

if (redis) {
  predictionWorker = new Worker("predictions", async (job) => {
    console.log("Processing prediction job:", job.data);
    // TODO: Implement when storage methods are ready
  }, { connection: redis });

  dataWorker = new Worker("dataUpdates", async (job) => {
    console.log("Processing data update job:", job.data);
    // TODO: Implement when storage methods are ready  
  }, { connection: redis });
}

// Schedule jobs only if Redis is available
export async function scheduleNightlyJobs() {
  if (!redis || !predictionQueue || !dataUpdateQueue) {
    console.log("Redis not available - skipping job scheduling");
    return;
  }

  try {
    const currentWeek = await getCurrentWeek();
    
    await predictionQueue.add("generatePredictions", {
      week: currentWeek,
      season: 2024
    }, {
      repeat: { pattern: "0 2 * * *" },
      removeOnComplete: 5,
      removeOnFail: 10
    });
    
    console.log("Scheduled nightly jobs successfully");
  } catch (error) {
    console.error("Failed to schedule jobs:", error);
  }
}

export function initializeJobs() {
  if (redis) {
    console.log("Job workers initialized with Redis");
    scheduleNightlyJobs();
  } else {
    console.log("Job workers disabled - Redis not available");
  }
}