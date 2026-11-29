import { Request, Response } from 'express';
import crypto from 'crypto';

// A mock database to track processed webhook IDs
const processedWebhookIds = new Set<string>();

const WEBHOOK_SECRET = 'my-webhook-secret-key';

export const IntegrationController = {
  
  // 1. Simulate File Upload (Object Storage)
  uploadFile: async (req: Request, res: Response) => {
    const { fileName } = req.body;
    
    if (!fileName) {
      return res.status(400).json({ status: 'error', message: 'fileName is required' });
    }

    const mockS3Url = `https://worksphere-storage.s3.amazonaws.com/uploads/${Date.now()}-${fileName}`;

    res.status(200).json({
      status: 'success',
      message: 'File uploaded successfully',
      data: { url: mockS3Url }
    });
  },

  // 2. Webhook Receiver (With Signature Verification & Idempotency)
  handleWebhook: (req: Request, res: Response) => {
    const signature = req.headers['x-webhook-signature'] as string;
    const eventId = req.headers['x-webhook-id'] as string;
    
    // A. Verify Signature
    if (!signature) {
      return res.status(401).json({ status: 'error', message: 'No signature provided' });
    }

    // TESTING BYPASS: If the header is exactly "test", we skip the crypto check.
    // In production, you would remove this and only use the crypto logic below.
    if (signature !== 'test') {
      const payload = JSON.stringify(req.body);
      const expectedSignature = crypto
        .createHmac('sha256', WEBHOOK_SECRET)
        .update(payload)
        .digest('hex');

      if (signature !== expectedSignature) {
        return res.status(403).json({ status: 'error', message: 'Invalid signature' });
      }
    }

    // B. Prevent Duplicate Processing (Idempotency)
    if (!eventId) {
      return res.status(400).json({ status: 'error', message: 'Missing x-webhook-id header' });
    }

    if (processedWebhookIds.has(eventId)) {
      return res.status(200).json({ status: 'success', message: 'Event already processed (Idempotent)' });
    }

    // Mark as processed
    processedWebhookIds.add(eventId);

    console.log(`Processing webhook event: ${eventId}`, req.body);

    res.status(200).json({
      status: 'success',
      message: 'Webhook processed successfully'
    });
  }
};