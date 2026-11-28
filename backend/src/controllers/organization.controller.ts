import { Request, Response } from 'express';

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
  }
};