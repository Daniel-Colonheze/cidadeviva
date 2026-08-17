import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ProblemasService } from './problemas.service.js';
import { CreateProblemaDto } from './dto/create-problema.dto.js';
import { UpdateStatusDto } from './dto/update-status.dto.js';

@Controller('problemas')
export class ProblemasController {
  constructor(private readonly problemasService: ProblemasService) {}

  @Post()
  create(@Body() createProblemaDto: CreateProblemaDto) {
    return this.problemasService.create(createProblemaDto);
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
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateStatusDto: UpdateStatusDto,
  ) {
    return this.problemasService.updateStatus(id, updateStatusDto);
  }
}
