import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class QuizzesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateQuizDto) {
    return this.prisma.quiz.create({
      data: {
        title: dto.title,
        status: (dto.status ?? 'DRAFT') as any,
        questions: {
          create: dto.questions.map((q) => ({
            type: q.type as any,
            prompt: q.prompt,
            order: q.order ?? 0,
            correct: q.correct,
            options: q.options?.length ? { create: q.options } : undefined,
          })),
        },
      },
      include: { questions: { include: { options: true } } },
    });
  }

  async list({ q, page, limit }: { q?: string; page: number; limit: number }) {
    const where = {
      deletedAt: null as any,
      ...(q ? { title: { contains: q, mode: 'insensitive' as const } } : {}),
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.quiz.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          title: true,
          createdAt: true,
          updatedAt: true,
          _count: { select: { questions: true } },
        },
      }),
      this.prisma.quiz.count({ where }),
    ]);

    return {
      items: items.map((i) => ({
        id: i.id,
        title: i.title,
        questionsCount: i._count.questions,
        createdAt: i.createdAt,
      })),
      page,
      limit,
      total,
    };
  }

  async get(id: string) {
    const quiz = await this.prisma.quiz.findFirst({
      where: { id, deletedAt: null as any },
      include: {
        questions: { orderBy: { order: 'asc' }, include: { options: true } },
      },
    });
    if (!quiz) throw new NotFoundException('Quiz not found');
    return quiz;
  }

  async softDelete(id: string) {
    const exists = await this.prisma.quiz.findFirst({
      where: { id, deletedAt: null as any },
    });
    if (!exists) throw new NotFoundException('Quiz not found');
    await this.prisma.quiz.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
    return { ok: true };
  }
}
