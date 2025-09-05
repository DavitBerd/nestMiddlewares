import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { AppController } from './app.controller';
import { LanguageMiddleware } from './middlewares/language.middleware';
import { ResponseTransformMiddleware } from './middlewares/response-transform.middleware';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LanguageMiddleware, ResponseTransformMiddleware)
      .forRoutes('*');
  }
}
