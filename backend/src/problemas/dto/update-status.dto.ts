import { StatusProblema } from '../../../generated/prisma/client.js';
import { IsEnum } from 'class-validator';

export class UpdateStatusDto {
  @IsEnum(StatusProblema)
  status: StatusProblema;
}
