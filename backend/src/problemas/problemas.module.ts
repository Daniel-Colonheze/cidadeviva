import { Module } from '@nestjs/common';
import { ProblemasController } from './problemas.controller.js';
import { ProblemasService } from './problemas.service.js';

@Module({
  controllers: [ProblemasController],
  providers: [ProblemasService],
})
export class ProblemasModule {}
