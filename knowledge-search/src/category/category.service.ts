import { Injectable } from '@nestjs/common';

import { Neo4jService } from '../neo4j/neo4j.service';

@Injectable()
export class CategoryService {

  constructor(
    private neo4jService: Neo4jService
  ) {}

  async findByCategory(name: string) {

    const session = this.neo4jService
      .getDriver()
      .session();

    try {

      const result = await session.run(
        `
        MATCH (n)

        WHERE $name IN labels(n)

        RETURN

          id(n) as id,

          coalesce(n.Nama, n.name) as name,

          labels(n) as labels

        ORDER BY name
        `,
        { name }
      );

      return result.records.map((record) => ({

        id: record.get('id').toNumber(),

        name: record.get('name'),

        labels: record.get('labels'),

      }));

    } finally {

      await session.close();

    }
  }
}