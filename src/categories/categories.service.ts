import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';
import { Category } from './entities/category.entity.js';

@Injectable()
export class CategoriesService {
  private categories: Category[] = [];

  create(createCategoryDto: CreateCategoryDto) {
    const category = new Category();
    category.id = this.categories.length + 1;
    category.name = createCategoryDto.name;
    category.description = createCategoryDto.description;
    this.categories.push(category);
    return category;
  }

  update(id: number, updateCategoryDto: UpdateCategoryDto) {
    const category = this.findOne(id);
    this.categories = this.categories.map((c) => {
      if (c.id === id) {
        return { ...c, ...updateCategoryDto };
      }
      return c;
    });
    return { ...category, ...updateCategoryDto };
  }

  findAll() {
    return this.categories;
  }

  findOne(id: number) {
    const category = this.categories.find((category) => category.id === id);
    if (!category) {
      throw new NotFoundException(`Category with id ${id} not found`);
    }
    return category;
  }

  remove(id: number) {
    const category = this.findOne(id);
    this.categories = this.categories.filter((c) => c.id !== id);
    return category;
  }
}
