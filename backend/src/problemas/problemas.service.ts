import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProblemaDto } from './dto/create-problema.dto.js';
import { UpdateStatusDto } from './dto/update-status.dto.js';

@Injectable()
export class ProblemasService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createProblemaDto: CreateProblemaDto) {
    return this.prisma.problema.create({
      data: {
        categoria: createProblemaDto.categoria,
        descricao: createProblemaDto.descricao,
        fotoUrl: createProblemaDto.fotoUrl ?? '',
        latitude: createProblemaDto.latitude,
        longitude: createProblemaDto.longitude,
      },
    });
  }

  async findAll() {
    return this.prisma.problema.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: number) {
    const problema = await this.prisma.problema.findUnique({
      where: {
        id,
      },
    });

    if (!problema) {
      throw new NotFoundException('Problema não encontrado');
    }

    return problema;
  }

  async updateStatus(id: number, updateStatusDto: UpdateStatusDto) {
    await this.findOne(id);

    return this.prisma.problema.update({
      where: {
        id,
      },
      data: {
        status: updateStatusDto.status,
      },
    });
  }
}
