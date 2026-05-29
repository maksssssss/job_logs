import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { Prisma, WorkType } from '@prisma/client'
import { PrismaService } from '../prisma/prisma.service'
import { CreateWorkTypeDto } from './dto/create-work-type.dto'
import { UpdateWorkTypeDto } from './dto/update-work-type.dto'

@Injectable()
export class WorkTypesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(): Promise<WorkType[]> {
    return this.prisma.workType.findMany({ orderBy: { name: 'asc' } })
  }

  async findOne(id: string): Promise<WorkType> {
    const wt = await this.prisma.workType.findUnique({ where: { id } })
    if (!wt) throw new NotFoundException(`Work type ${id} not found`)
    return wt
  }

  async create(dto: CreateWorkTypeDto): Promise<WorkType> {
    try {
      return await this.prisma.workType.create({ data: dto })
    } catch (err) {
      this.translatePrismaError(err)
      throw err
    }
  }

  async update(id: string, dto: UpdateWorkTypeDto): Promise<WorkType> {
    try {
      return await this.prisma.workType.update({ where: { id }, data: dto })
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === 'P2025'
      ) {
        throw new NotFoundException(`Work type ${id} not found`)
      }
      this.translatePrismaError(err)
      throw err
    }
  }

  async remove(id: string): Promise<void> {
    try {
      await this.prisma.workType.delete({ where: { id } })
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if (err.code === 'P2025') {
          throw new NotFoundException(`Work type ${id} not found`)
        }
        if (err.code === 'P2003') {
          throw new ConflictException(
            'Нельзя удалить вид работ: на него ссылаются записи журнала',
          )
        }
      }
      throw err
    }
  }

  private translatePrismaError(err: unknown): void {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === 'P2002'
    ) {
      throw new ConflictException('Вид работ с таким названием уже существует')
    }
  }
}
