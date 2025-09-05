import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LanguageMiddleware implements NestMiddleware {
  use = (
    req: Request & { message?: string },
    res: Response,
    next: NextFunction,
  ) => {
    const lang = ((req.query.lang as string) || '').toLowerCase();
    req.message = lang === 'ge' ? 'გამარჯობა' : 'Hello';
    next();
  };
}
