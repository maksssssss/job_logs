import { Module } from '@nestjs/common'
import { PrismaModule } from './prisma/prisma.module'
import { WorkTypesModule } from './work-types/work-types.module'
import { WorkEntriesModule } from './work-entries/work-entries.module'

@Module({
  imports: [PrismaModule, WorkTypesModule, WorkEntriesModule],
})
export class AppModule {}
