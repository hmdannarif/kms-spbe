import {
  Controller,
  Get,
  Param
} from '@nestjs/common';

import { CategoryService } from './category.service';

@Controller('category')
export class CategoryController {

  constructor(
    private readonly categoryService: CategoryService
  ) {}

  @Get(':name')
  findByCategory(
    @Param('name') name: string
  ) {

    return this.categoryService
      .findByCategory(name);

  }
}