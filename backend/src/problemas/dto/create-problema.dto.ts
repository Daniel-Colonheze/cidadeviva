import { CategoriaProblema } from '../../../generated/prisma/client.js';
import {
  IsEnum,
  IsLatitude,
  IsLongitude,
  IsNotEmpty,
  IsString,
} from 'class-validator';

export class CreateProblemaDto {
  @IsEnum(CategoriaProblema)
  categoria: CategoriaProblema;

  @IsString()
  @IsNotEmpty()
  descricao: string;

  @IsLatitude()
  latitude: number;

  @IsLongitude()
  longitude: number;
}