import { Module } from '@nestjs/common';
import { BooksService } from './books.service';
import { BooksController } from './books.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Book, BookSchema } from './schema/book.schema';
import { Order, OrdersSchema } from 'src/orders/schema/order.schema';
import { Reviews, ReviewsSchema } from 'src/reviews/schema/review.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Book.name, schema: BookSchema },
      { name: Order.name, schema: OrdersSchema },
      { name: Reviews.name, schema: ReviewsSchema },
    ]),
  ],
  controllers: [BooksController],
  providers: [BooksService],
  exports: [BooksService]
})

export class BooksModule { }
