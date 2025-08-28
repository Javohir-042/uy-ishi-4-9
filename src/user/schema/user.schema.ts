import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema({
    timestamps: true,
    versionKey: false,
    virtuals: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
})
export class User extends Document {
    @Prop({ required: true })
    fullName: string;

    @Prop({required: true ,unique: true})
    email: string;

    @Prop({required: true})
    password: string;
}

const UserSchema = SchemaFactory.createForClass(User);

UserSchema.virtual('order', {
    ref: 'Order',
    localField: '_id',
    foreignField: 'userId',
});

UserSchema.virtual('reviws', {
    ref: 'Reviews',
    localField: '_id',
    foreignField: 'userId',
});

export { UserSchema };