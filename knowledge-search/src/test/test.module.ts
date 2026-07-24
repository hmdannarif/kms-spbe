import { Module } from '@nestjs/common';
import { TestController } from './test.controller';
import { TestService } from './test.service';

import { Neo4jModule } from '../neo4j/neo4j.module';

@Module({
  imports: [Neo4jModule],
  controllers: [TestController],
  providers: [TestService],
})
export class TestModule {}