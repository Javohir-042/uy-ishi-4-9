
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import * as mongoose from 'mongoose';

@Schema({ timestamps: true , versionKey: false })
export class Order extends mongoose.Document {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
    userId: string;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "Book" })
    bookId: string;

    @Prop({ required: true })
    quantity: number;
}
export const OrdersSchema = SchemaFactory.createForClass(Order);