import { Injectable } from '@nestjs/common';
import { Neo4jService } from '../neo4j/neo4j.service';

@Injectable()
export class TestService {

  constructor(private neo4jService: Neo4jService) {}

  async testConnection() {

    const session = this.neo4jService
      .getDriver()
      .session();

    try {

      const result = await session.run(
        'MATCH (n) RETURN count(n) as total'
      );

      return result.records[0].get('total').toNumber();

    } finally {
      await session.close();
    }
  }
}