import { Request, Response } from 'express';
import { notificationQueue } from '../utils/queue'; // Import the queue

// Define the shape of our data to satisfy TypeScript
type Organization = {
  id: string;
  name: string;
  createdAt: string;
};

const organizations: Organization[] = [];

export const OrganizationController = {
  // GET /api/v1/organizations
  getAll: (req: Request, res: Response) => {
    res.status(200).json({
      status: 'success',
      data: organizations
    });
  },

  // POST /api/v1/organizations
  create: (req: Request, res: Response) => {
    const { name } = req.body;

    // Validate input
    if (!name || typeof name !== 'string') {
      return res.status(400).json({
        status: 'error',
        message: 'Organization name is required and must be a string.'
      });
    }

    const newOrg: Organization = {
      id: Date.now().toString(),
      name: name,
      createdAt: new Date().toISOString()
    };

    organizations.push(newOrg);

    res.status(201).json({
      status: 'success',
      data: newOrg
    });
  },

  // POST /api/v1/organizations/notify (For Assessment 07)
  testNotification: async (req: Request, res: Response) => {
    const { taskId, shouldFail } = req.body;
    
    try {
      // Add a job to the background queue
      const job = await notificationQueue.add('send-email', {
        taskId: taskId || 'task-123',
        shouldFail: shouldFail || false, // If true, the worker will throw an error to test retries
      });

      res.status(202).json({
        status: 'success',
        message: `Job ${job.id} added to queue successfully.`,
      });
    } catch (error) {
      res.status(500).json({
        status: 'error',
        message: 'Failed to add job to queue.',
      });
    }
  },
};