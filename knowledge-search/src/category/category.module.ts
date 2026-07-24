import { Module } from '@nestjs/common';

import { CategoryController } from './category.controller';

import { CategoryService } from './category.service';

import { Neo4jModule } from '../neo4j/neo4j.module';

@Module({

  imports: [Neo4jModule],

  controllers: [CategoryController],

  providers: [CategoryService],

})

export class CategoryModule {}