import { Request, Response } from 'express';
import { generateAccessToken, generateRefreshToken } from '../utils/jwt';

export const login = async (req: Request, res: Response) => {
  const { email, password, role } = req.body;

  // Validation
  if (!email || !password || !role) {
    return res.status(400).json({ status: 'error', message: 'Email, password, and role are required' });
  }

  // MOCK LOGIN: For now, we accept any password and assign a fake ID
  const userId = '123e4567-e89b-12d3-a456-426614174000';
  const orgId = '123e4567-e89b-12d3-a456-426614174001';

  const accessToken = generateAccessToken(userId, role, orgId);
  const refreshToken = generateRefreshToken(userId);

  res.status(200).json({
    status: 'success',
    data: { accessToken, refreshToken, user: { id: userId, email, role, orgId } }
  });
};