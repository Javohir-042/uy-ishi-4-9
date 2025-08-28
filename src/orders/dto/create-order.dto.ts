import { IsMongoId, IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateOrderDto {
    @IsMongoId()
    @IsNotEmpty()
    userId: string;

    @IsMongoId()
    @IsNotEmpty()
    bookId: string;

    @IsNumber()
    @IsNotEmpty()
    quantity: number;
}