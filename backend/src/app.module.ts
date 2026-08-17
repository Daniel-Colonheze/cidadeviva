import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module.js';
import { ProblemasModule } from './problemas/problemas.module.js';
import { AuthModule } from './auth/auth.module.js';

@Module({
  imports: [PrismaModule, ProblemasModule, AuthModule],
})
export class AppModule {}