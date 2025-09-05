import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class ResponseTransformMiddleware implements NestMiddleware {
  use = (req: Request, res: Response, next: NextFunction) => {
    const originalJson = res.json;
    res.json = (body: any) =>
      originalJson.call(res, {
        status: 'success',
        timestamp: new Date(),
        data: body,
      });
    next();
  };
}
