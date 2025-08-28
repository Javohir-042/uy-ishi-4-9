import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Reviews } from './schema/review.schema';
import { isValidObjectId, Model } from 'mongoose';
import { UserService } from 'src/user/user.service';
import { BooksService } from 'src/books/books.service';
import { ISuccessResponse } from 'src/interface/success-respons';
import { getSuccessRes } from 'src/utils/getSuccessResponse';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectModel(Reviews.name) private readonly reviewsModel: Model<Reviews>,

    private readonly userService: UserService,

    private readonly bookService: BooksService,

  ) { }

  async create(dto: CreateReviewDto): Promise<ISuccessResponse> {

    const user = await this.userService.findOne(dto.userId);

    if (!user) {
      throw new NotFoundException('User not found')
    }

    const book = await this.bookService.findOne(dto.bookId.toString());

    if (!book) {
      throw new NotFoundException('Book not found')
    }

    const review = await this.reviewsModel.create(dto);

    return getSuccessRes(review, 201);
  }

  async findAll(): Promise<ISuccessResponse> {
    const reviews = await this.reviewsModel
      .find()
      .populate('userId')
      .populate('bookId')
      .exec();

    return getSuccessRes(reviews);
  }

  async findOne(id: string): Promise<ISuccessResponse> {
    if (!isValidObjectId(id)) {
      throw new NotFoundException('Invalid review id')
    }

    const review = await this.reviewsModel
      .findById(id)
      .populate('userId')
      .populate('bookId')
      .exec();

    if (!review) {
      throw new NotFoundException('Reviews not found')
    }

    return getSuccessRes(review);
  }


  async update(id: string, updateReviewDto: UpdateReviewDto): Promise<ISuccessResponse> {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid review id')
    }

    const review = await this.reviewsModel.findByIdAndUpdate(id, updateReviewDto, { new: true })
      .populate('userId')
      .populate('bookId')
      .exec();

    if (!review) {
      throw new NotFoundException('Review not found')
    }

    return getSuccessRes(review)
  }



  async remove(id: string): Promise<ISuccessResponse> {

    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid review ID');
    }
    const review = await this.reviewsModel.findByIdAndDelete(id)
      .populate('userId')
      .populate('bookId')
      .exec();

    if (!review) {
      throw new NotFoundException('Review not found');
    }

    return getSuccessRes(review, 200);
  }
}
