import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
  profissionalId?: string;
}

export function autenticar(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ erro: 'Token não fornecido' });

  const [, token] = authHeader.split(' ');
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'segredo_dev') as { id: string };
    req.profissionalId = decoded.id;
    return next();
  } catch {
    return res.status(401).json({ erro: 'Token inválido' });
  }
}
