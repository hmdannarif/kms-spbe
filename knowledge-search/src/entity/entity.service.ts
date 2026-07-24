import { Injectable } from '@nestjs/common';
import { Neo4jService } from '../neo4j/neo4j.service';

@Injectable()
export class EntityService {

  constructor(
    private neo4jService: Neo4jService
  ) {}

  async findOne(id: number) {

    const session = this.neo4jService
      .getDriver()
      .session();

    try {

      const result = await session.run(
        `
        MATCH (n)
        WHERE id(n) = $id

        OPTIONAL MATCH (n)-[r]-(m)

        RETURN

          properties(n) as properties,

          labels(n) as labels,

          collect({

            relation: type(r),

            targetId: toInteger(id(m)),

            targetName: coalesce(m.Nama, m.name),

            targetLabels: labels(m)

          }) as relations
        `,
        { id }
      );

      if (result.records.length === 0) {

        return null;

      }

      const record = result.records[0];

      return {

        properties: record.get('properties'),

        labels: record.get('labels'),

        relations: record.get('relations'),

      };

    } finally {

      await session.close();

    }
  }
}