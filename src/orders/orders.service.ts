import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Order } from './schema/order.schema';
import { UserService } from 'src/user/user.service';
import { BooksService } from 'src/books/books.service';
import { ISuccessResponse } from 'src/interface/success-respons';
import { getSuccessRes } from 'src/utils/getSuccessResponse';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private readonly ordersModel: Model<Order>,
    private readonly userService: UserService,
    private readonly bookService: BooksService,
  ) { }

  async create(createOrderDto: CreateOrderDto): Promise<ISuccessResponse> {
    const order = await this.ordersModel.create(createOrderDto);
    return getSuccessRes(order)
  }

  async findAll(): Promise< ISuccessResponse> {
    const order = await this.ordersModel
      .find()
      .populate('userId')
      .populate('bookId')
      .exec();
    return getSuccessRes(order);
  }

  async findOne(id: string): Promise<ISuccessResponse> {
    if(!isValidObjectId(id)){
      throw new NotFoundException('Invalid order id')
    }

    const order = await this.ordersModel
      .findById(id)
      .populate('userId')
      .populate('bookId')
      .exec();
    
    if(!order){
      throw new NotFoundException('Order not found')
    }

    return getSuccessRes(order)
  }

  async update(id: string, updateOrderDto: UpdateOrderDto): Promise<ISuccessResponse> {
    if(!isValidObjectId(id)){
      throw new NotFoundException('Invalid order id')
    }
    const order = await this.ordersModel.findByIdAndUpdate(id, updateOrderDto, { new: true })
      .populate('userId')
      .populate('bookId')
      .exec();
    
    if(!order){
      throw new NotFoundException('Order not found')
    }

    return getSuccessRes(order)
  }

  async remove(id: string): Promise<ISuccessResponse> {
    if(!isValidObjectId(id)){
      throw new NotFoundException('Invalid order id');
    }

    const order = await this.ordersModel.findByIdAndDelete(id)
      .populate('userId')
      .populate('bookId')
      .exec()

    if(!order){
      throw new NotFoundException('Order not found')
    }

    return getSuccessRes({})
  }
}
