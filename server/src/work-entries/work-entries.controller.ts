import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common'
import { WorkEntriesService } from './work-entries.service'
import { CreateWorkEntryDto } from './dto/create-work-entry.dto'
import { UpdateWorkEntryDto } from './dto/update-work-entry.dto'
import { QueryWorkEntryDto } from './dto/query-work-entry.dto'

@Controller('work-entries')
export class WorkEntriesController {
  constructor(private readonly service: WorkEntriesService) {}

  @Get()
  findAll(@Query() query: QueryWorkEntryDto) {
    return this.service.findAll(query)
  }

  @Post()
  create(@Body() dto: CreateWorkEntryDto) {
    return this.service.create(dto)
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateWorkEntryDto,
  ) {
    return this.service.update(id, dto)
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.remove(id)
  }
}
