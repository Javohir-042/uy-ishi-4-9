import { Prop, Schema, SchemaFactory, Virtual } from "@nestjs/mongoose";
import * as mongoose from 'mongoose';                               // mongoose kutubhonasini import qilish


@Schema({                                           // Bu dekorator classini Mongoose schema sifatida belgilaydi
    timestamps: true,                               // MongoDB hujjatiga avtomatik createAt va updateAt maydonlarini qo'shadi. Yaratilgan vaqti va yangilangan vaqtini chiqarib beradi 
    versionKey: false,                              // MongoDB ning __v (versiya) maydonini olib tashlaydi
    toJSON: { virtuals: true },                     // Jsonga aylantirilgandan virtual maydonlar ham chiqadi
    toObject: { virtuals: true }                    // Object ga aylantirilganda ham virtual maydonlar ham chiqadi
})


export class Book extends mongoose.Document {
    @Prop({ required: true })                       // Prop -> Mongose schema maydoni  // ({ required:true }) -> majburiy maydon (yuborilmasa xato beradi)
    title: string;

    @Prop({ required: true })
    author: string;

    @Prop({})                                       // Narx -> Yuborilmasa ham boladi (ixtiyoriy)
    price?: number;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Categories' })      // ref: 'Categories' -> collection bilan relation o'rnatadi
    categoryId: mongoose.Schema.Types.ObjectId;
}

const BookSchema = SchemaFactory.createForClass(Book);                      // Classdan Mongoose schema yaratib olish

BookSchema.virtual('order', {                                       // buni commentariyasini pastga qoydim uzun bolib ketgani uchun 
    ref: 'Order',
    localField: "_id",
    foreignField: 'bookId',
});

BookSchema.virtual('reviews', {                                     // bu ham tepadagi bilan bir xil. bu faqat virtual maydon reviews nomida farqi bor
    ref: 'Reviews',
    localField: '_id',
    foreignField: 'bookId'
});

export { BookSchema };                                              // Tayyor schemani tashqariga export qilish




// ===========================================================

// NestJS mongoose integratsiyasi uchun kerakli dekoratorlarni import qilyapmiz:
// @Schema, @Prop → klassdan Mongoose schema yaratish imkonini beradi
// SchemaFactory → klass asosida schema yasash uchun kerak

// import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";  <= shu cod


// ================================================================================


// BookSchema.virtual('order', {
//     ref: 'Order',
//     localField: "_id",
//     foreignField: 'bookId',
// });
                                    // <= bu codi

// Virtual field haqiqiy DB da saqalanmady lekin query qilinganda populate qilb olish mumkun 
// Order dagen virtual maydon yaratildi 
// ref: 'Order' => Order collection bilan bo'g'liq
// localFiled: '_id' => Book jadvalidagi id orqali bog'lanadi 
// foreginFiled: 'bookId' => Order collection ichdagi bookId maydoni bilan ulanadi 


// ==================== Oddiy aytganda ============================================================

// Book — bu MongoDB collection modeli.

// title, author → majburiy maydonlar.

// price → ixtiyoriy maydon.

// categoryId → Categories collection bilan bog‘langan ObjectId.

// order (virtual) → kitobga tegishli buyurtmalar (Order collection dan) ni olish uchun.

// reviews (virtual) → kitobga yozilgan sharhlarni (Reviews collection dan) olish uchun.