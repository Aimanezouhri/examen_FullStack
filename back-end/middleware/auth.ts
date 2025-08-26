import { Request, Response, NextFunction } from 'express';

/**
 * Middleware om te controleren of de ingelogde gebruiker admin is.
 * express-jwt zet de claims van de JWT standaard op req.auth
 */
export function requireAdmin(req: Request, res: Response, next: NextFunction) {
    const auth = (req as any).auth; // express-jwt voegt dit toe
    if (!auth) {
        return res.status(401).json({ message: 'auth.required' });
    }
    if (auth.role !== 'admin') {
        return res.status(403).json({ message: 'auth.forbidden' });
    }
    next();
}
