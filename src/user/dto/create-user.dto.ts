import { IsEmail, IsNotEmpty, IsString, IsStrongPassword } from "class-validator";              // NestJS’ning validatsiya qilish uchun ishlatadigan mashhur kutubxonasi.


export class CreateUserDto {                                                                    // DTO (Data Transfer Object) → bu backendga yuboriladigan ma’lumotlarni qat’iy shaklda qabul qilish uchun ishlatiladi.
    @IsString()
    @IsNotEmpty()                                                                               // bo‘sh string yuborilsa ("" yoki null), xato beradi.    
    fullName: string;

    @IsEmail()                                                                                  // qiymat email farmatida bolishi shart degani (javohir@gmail.com ) huddi shunday
    @IsNotEmpty()                                                                               // email bo‘sh bo‘lishiga ruxsat bermaydi.
    email: string;

    @IsStrongPassword()
    @IsNotEmpty()
    password: string;
}


// ===============================================================
     // ====== class-validator ===================

// class-validator → NestJS’ning validatsiya qilish uchun ishlatadigan mashhur kutubxonasi.

// Undan kerakli decorator’larni olib kelyapmiz:

// @IsEmail → maydon (field) email formatida ekanligini tekshiradi (test@gmail.com kabi).

// @IsNotEmpty → maydon bo‘sh (empty) bo‘lishiga yo‘l qo‘ymaydi.

// @IsString → qiymat string ekanligini tekshiradi.

// @IsStrongPassword → parolni kuchli (strong) ekanligini tekshiradi (uzunlik, katta-kichik harflar, raqamlar va belgilardan iborat bo‘lishini majburiy qiladi).


// ==================== Password ===============================================

// @IsStrongPassword() → parolni kuchli ekanligini tekshiradi. Masalan:

// Minimal uzunlik → odatda 8 ta belgidan kam bo‘lmasligi kerak

// Katta harf (A-Z) bo‘lishi shart

// Kichik harf (a-z) bo‘lishi shart

// Raqam (0-9) bo‘lishi shart

// Maxsus belgi (!@#$%^&*) bo‘lishi shart

// @IsNotEmpty() → bo‘sh parol yuborilsa qabul qilinmaydi.