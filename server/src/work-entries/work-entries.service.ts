import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { Prisma, WorkEntry } from '@prisma/client'
import { PrismaService } from '../prisma/prisma.service'
import { CreateWorkEntryDto } from './dto/create-work-entry.dto'
import { UpdateWorkEntryDto } from './dto/update-work-entry.dto'
import { QueryWorkEntryDto } from './dto/query-work-entry.dto'

type WorkEntryWithType = Prisma.WorkEntryGetPayload<{
  include: { workType: true }
}>

@Injectable()
export class WorkEntriesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(query: QueryWorkEntryDto): Promise<WorkEntryWithType[]> {
    const where: Prisma.WorkEntryWhereInput = {}

    if (query.dateFrom || query.dateTo) {
      where.performedAt = {
        ...(query.dateFrom ? { gte: new Date(query.dateFrom) } : {}),
        ...(query.dateTo ? { lte: new Date(query.dateTo) } : {}),
      }
    }
    if (query.workTypeId) {
      where.workTypeId = query.workTypeId
    }

    const sortField = query.sortBy === 'createdAt' ? 'createdAt' : 'performedAt'
    const sortOrder: Prisma.SortOrder = query.order === 'ASC' ? 'asc' : 'desc'

    return this.prisma.workEntry.findMany({
      where,
      orderBy: [{ [sortField]: sortOrder }, { createdAt: 'desc' }],
      include: { workType: true },
    })
  }

  async findOne(id: string): Promise<WorkEntryWithType> {
    const entry = await this.prisma.workEntry.findUnique({
      where: { id },
      include: { workType: true },
    })
    if (!entry) throw new NotFoundException(`Work entry ${id} not found`)
    return entry
  }

  async create(dto: CreateWorkEntryDto): Promise<WorkEntryWithType> {
    await this.assertWorkTypeExists(dto.workTypeId)
    return this.prisma.workEntry.create({
      data: {
        performedAt: new Date(dto.performedAt),
        workTypeId: dto.workTypeId,
        volume: dto.volume,
        executorFullName: dto.executorFullName,
      },
      include: { workType: true },
    })
  }

  async update(id: string, dto: UpdateWorkEntryDto): Promise<WorkEntryWithType> {
    if (dto.workTypeId) {
      await this.assertWorkTypeExists(dto.workTypeId)
    }
    try {
      return await this.prisma.workEntry.update({
        where: { id },
        data: {
          ...(dto.performedAt
            ? { performedAt: new Date(dto.performedAt) }
            : {}),
          ...(dto.workTypeId ? { workTypeId: dto.workTypeId } : {}),
          ...(dto.volume !== undefined ? { volume: dto.volume } : {}),
          ...(dto.executorFullName !== undefined
            ? { executorFullName: dto.executorFullName }
            : {}),
        },
        include: { workType: true },
      })
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === 'P2025'
      ) {
        throw new NotFoundException(`Work entry ${id} not found`)
      }
      throw err
    }
  }

  async remove(id: string): Promise<void> {
    try {
      await this.prisma.workEntry.delete({ where: { id } })
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === 'P2025'
      ) {
        throw new NotFoundException(`Work entry ${id} not found`)
      }
      throw err
    }
  }

  private async assertWorkTypeExists(workTypeId: string): Promise<void> {
    const exists = await this.prisma.workType.findUnique({
      where: { id: workTypeId },
      select: { id: true },
    })
    if (!exists) {
      throw new BadRequestException(`Work type ${workTypeId} not found`)
    }
  }
}
