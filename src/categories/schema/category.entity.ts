
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import * as mongoose from 'mongoose';

@Schema({ 
    timestamps: true, 
    versionKey: false, 
    virtuals: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
})

export class Categories extends mongoose.Document {
    @Prop({ required: true })
    name: string;
}

const CategoriesSchema = SchemaFactory.createForClass(Categories);

CategoriesSchema.virtual('user', {
    ref: 'User',
    localField: '_id',
    foreignField: "categoryId",
});

CategoriesSchema.virtual('book', {
    ref: 'Book',
    localField: '_id',
    foreignField: 'categoryId'
});

export { CategoriesSchema };