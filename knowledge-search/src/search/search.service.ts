import { Injectable } from '@nestjs/common';
import { Neo4jService } from '../neo4j/neo4j.service';

@Injectable()
export class SearchService {

  constructor(private neo4jService: Neo4jService) {}

  async search(q: string) {

    const session = this.neo4jService
      .getDriver()
      .session();

    try {

      const result = await session.run(
        `
        CALL db.index.fulltext.queryNodes(
          "searchIndex",
          $q
        )
        YIELD node, score

        RETURN
          id(node) as id,
          node.name as name,
          labels(node) as labels,
          score

        LIMIT 10
        `,
        { q }
      );

      return result.records.map((record) => ({

        id: record.get('id').toNumber(),

        name: record.get('name'),

        labels: record.get('labels'),

        score: record.get('score'),

      }));

    } finally {

      await session.close();
    }
  }
}