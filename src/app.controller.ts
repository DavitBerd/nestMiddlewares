import { Controller, Get, Req } from '@nestjs/common';
import { Request } from 'express';

@Controller('/hello')
export class AppController {
  @Get()
  getHello(@Req() req: Request & { message?: string }) {
    return { message: req.message || 'Hello default' };
  }
}
