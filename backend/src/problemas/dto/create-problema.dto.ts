import { CategoriaProblema } from '../../../generated/prisma/client.js';
import {
  IsEnum,
  IsLatitude,
  IsLongitude,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateProblemaDto {
  @IsEnum(CategoriaProblema)
  categoria: CategoriaProblema;

  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  descricao: string;

  @IsOptional()
  @IsString()
  fotoUrl?: string;

  @IsLatitude()
  latitude: number;

  @IsLongitude()
  longitude: number;
}
