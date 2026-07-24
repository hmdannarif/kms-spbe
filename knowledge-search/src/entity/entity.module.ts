import { Module } from '@nestjs/common';

import { EntityController } from './entity.controller';
import { EntityService } from './entity.service';

import { Neo4jModule } from '../neo4j/neo4j.module';

@Module({

  imports: [Neo4jModule],

  controllers: [EntityController],

  providers: [EntityService],

})
export class EntityModule {}