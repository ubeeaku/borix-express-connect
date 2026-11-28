import type { VercelRequest, VercelResponse } from '@vercel/node';

export const config = {
  runtime: 'edge',
};

export default function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  return res.status(200).json({
    success: true,
    message: 'Borix Express API is working',
    method: req.method,
    timestamp: new Date().toISOString(),
  });
}