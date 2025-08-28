import { IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";        // class-validator kutubhonasidan kerakli dekoratorlarni import qilish. bu dekaratorlar ma'lumot kelganda uni tekshirish va (validation) uchun ishlatiladi

export class CreateBookDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    author:string;

    @IsNumber()
    @IsOptional()
    price: number;

    @IsMongoId()
    @IsNotEmpty()
    categoryId: string;
}


// ==============================================================

// import { IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";     <= shu cod

// class-validator kutubxonasidan kerakli dekoratorlarni import qilyapmiz
// Bu dekoratorlar ma'lumot kelganda uni tekshirish (validation) uchun ishlatiladi

// ==============================================================

// export class CreateBookDto {      <= bu cod

// DTO-bu tashqi tomonda keladigan (masalan API orqali) ma'lumotlarni oldindan belgilanga formatda qabul qishil va tekshirish uchun ishlatiladi

// ================================================================

// @IsString() => kelgan malumot string bolishini tekshiradi

// @IsNotEmpty()  =>  kelgan string bosh bolmasligini tekshradi   

// title: string;  => Kitob nomi (majburiy string qiymat)

// @IsNumber()  =>  Qiymat son bolishi tekshiradi

// @IsOptional()  => Bu maydon majburiy emas (kiritilmasa ham bo'ladi)

// @IsMongoId()  =>  Qiymat MongoDB ObjectId farmatida bolishini tekshiradi

