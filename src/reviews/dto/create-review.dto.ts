import { IsMongoId, IsNotEmpty, IsInt, IsOptional, Max, Min, IsString } from "class-validator";

export class CreateReviewDto {

    @IsMongoId()
    @IsNotEmpty()
    userId: string;

    @IsMongoId()
    @IsNotEmpty()
    bookId: string | number;

    @IsInt()
    @Min(1)
    @Max(5)
    @IsOptional()
    rating?: number;
}