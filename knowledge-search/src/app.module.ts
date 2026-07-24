import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TestModule } from './test/test.module';
import { Neo4jModule } from './neo4j/neo4j.module';
import { SearchModule } from './search/search.module';
import { EntityModule } from './entity/entity.module';
import { CategoryService } from './category/category.service';
import { CategoryController } from './category/category.controller';
import { CategoryModule } from './category/category.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TestModule,
    Neo4jModule,
    SearchModule,
    EntityModule,
    CategoryModule,
  ],
  providers: [CategoryService],
  controllers: [CategoryController],
})
export class AppModule {}