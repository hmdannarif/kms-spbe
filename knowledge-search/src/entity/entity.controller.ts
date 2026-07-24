import { Controller, Get, Param } from '@nestjs/common';
import { EntityService } from './entity.service';

@Controller('entity')
export class EntityController {

  constructor(
    private entityService: EntityService
  ) {}

  @Get(':id')
  async findOne(
    @Param('id') id: string
  ) {

    return this.entityService.findOne(
      Number(id)
    );

  }
}