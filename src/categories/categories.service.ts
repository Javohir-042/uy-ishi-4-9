import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Categories } from './schema/category.entity';
import { Model } from 'mongoose';
import { ISuccessResponse } from 'src/interface/success-respons';
import { getSuccessRes } from 'src/utils/getSuccessResponse';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectModel(Categories.name) private readonly categoriesModel: Model<Categories>,
  ) { }

  async create(createCategoryDto: CreateCategoryDto): Promise<ISuccessResponse> {
    const newCategories = await this.categoriesModel.create(createCategoryDto)

    return getSuccessRes(newCategories, 201);
  }

  async findAll(): Promise<ISuccessResponse> {
    const categories = await this.categoriesModel.find()
      .populate('user')
      .populate('book')

    return getSuccessRes(categories)
  }

  async findOne(id: string): Promise<ISuccessResponse> {

    const categories = await this.categoriesModel.findById(id)
      .populate('user')
      .populate('book')

    if (!categories) {
      throw new NotFoundException('Categories not found')
    }

    return getSuccessRes(categories)
  }

  async update(id: string, updateCategoryDto: UpdateCategoryDto): Promise<ISuccessResponse> {
    const categories = await this.categoriesModel.findByIdAndUpdate(id, updateCategoryDto, { new: true })

    if(!categories) {
      throw new NotFoundException('Categories not found');
    }

    return getSuccessRes(categories)
  }

  async remove(id: string): Promise<ISuccessResponse> {
    const categories = await this.categoriesModel.findByIdAndDelete(id)

    if(!categories){
      throw new NotFoundException('Categories not found')
    }

    return getSuccessRes({})
  }
}
