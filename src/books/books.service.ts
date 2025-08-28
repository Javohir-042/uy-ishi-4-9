import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Book } from './schema/book.schema';
import { ISuccessResponse } from 'src/interface/success-respons';
import { getSuccessRes } from 'src/utils/getSuccessResponse';
import { isValidObjectId, Model } from 'mongoose';

@Injectable()
export class BooksService {
  constructor(
    @InjectModel(Book.name) private readonly bookModel: Model<Book>,
  ){}

  async create(createBookDto: CreateBookDto): Promise<ISuccessResponse> {
    const newBook = await this.bookModel.create(createBookDto)

    return getSuccessRes(newBook, 201);
  }

  async findAll(): Promise<ISuccessResponse> {
    const book = await this.bookModel
      .find()
      .populate('categoryId')
      .populate('order')
      .populate('reviews');

    return getSuccessRes(book);
  }

  async findOne(id: string): Promise<ISuccessResponse>{

    if(!isValidObjectId(id)){
      throw new NotFoundException('Invalit book id');
    }

    const book = await this.bookModel
      .findById(id)
      .populate('categoryId')
      .populate('order')
      .populate('reviews');


    if(!book){
      throw new NotFoundException('Book not found')
    }

    return getSuccessRes(book)
  }

  async update(id: string, updateBookDto: UpdateBookDto): Promise<ISuccessResponse>{

    if(!isValidObjectId(id)){
      throw new NotFoundException('Invalit book id')
    }

    const updateBook = await this.bookModel.findByIdAndUpdate(id, updateBookDto, { new: true });

    if(!updateBook){
      throw new NotFoundException('Book not found')
    }

    return getSuccessRes(updateBook)
  }

  async remove(id: string): Promise<ISuccessResponse> {

    if(!isValidObjectId(id)){
      throw new NotFoundException('Invalit book id')
    }

    const deleteBook = await this.bookModel.findByIdAndDelete(id)

    if(!deleteBook){
      throw new NotFoundException('DeleteBook not found')
    }

    return getSuccessRes({})
  }
}
