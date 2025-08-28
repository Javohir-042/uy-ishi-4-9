
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import * as mongoose from 'mongoose';

@Schema({ timestamps: true, versionKey: false })
export class Reviews extends mongoose.Document {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User',required:true })
    userId: mongoose.Schema.Types.ObjectId;

    @Prop({ type: mongoose.Types.ObjectId, ref: 'Book', required:true })
    bookId: mongoose.Schema.Types.ObjectId;

    @Prop({ default:1 })
    rating?: number;
}

export const ReviewsSchema = SchemaFactory.createForClass(Reviews);