import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ProblemasService } from './problemas.service.js';
import { CreateProblemaDto } from './dto/create-problema.dto.js';
import { UpdateStatusDto } from './dto/update-status.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { multerConfig } from './multer.config.js';

@Controller('problemas')
export class ProblemasController {
  constructor(private readonly problemasService: ProblemasService) {}

  @Post()
  @UseInterceptors(FileInterceptor('foto', multerConfig))
  create(
    @Body() createProblemaDto: CreateProblemaDto,
    @UploadedFile() foto: Express.Multer.File,
  ) {
    if (!foto) {
      throw new BadRequestException('A foto do problema é obrigatória');
    }

    const fotoUrl = `http://localhost:${process.env.PORT ?? 3001}/uploads/${foto.filename}`;

    return this.problemasService.create(createProblemaDto, fotoUrl);
  }

  @Get()
  findAll() {
    return this.problemasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.problemasService.findOne(id);
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard)
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateStatusDto: UpdateStatusDto,
  ) {
    return this.problemasService.updateStatus(id, updateStatusDto);
  }
}
