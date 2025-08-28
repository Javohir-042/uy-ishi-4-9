import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';

import { BooksService } from './books.service';                   // bu servis orqali barcha ishlar (DB bilan ishlash, CRUD) amalga oshadi

import { CreateBookDto } from './dto/create-book.dto';            // CreateBookDto => kitob yaratish uchun ma'lumot formati   
import { UpdateBookDto } from './dto/update-book.dto';            // UpdateBookDto => kitobni yangilash uchun ma'lumot formati


@Controller('books')                                              // barcha routelar 'books' bilan boshlanadi. bu yoli hozirki codda (/api/books) api dan keyingi kealadigan yoli 
export class BooksController {

  constructor(private readonly booksService: BooksService) {}     // BooksService ni inject qilamiz,  private readonly → faqat shu class ichida ishlatiladi va o'zgarmaydi

  @Post()
  create(@Body() createBookDto: CreateBookDto) {                  // @Body() request body dagi malumotni DTO formatida oladi. // createBookDto → foydalanuvchi yuborgan kitob ma'lumotlari

    return this.booksService.create(createBookDto);               // Service dagi create funksiyasini chaqirib, DB ga yangi kitob qo'shamiz
  }

  @Get()                                                          // GET /books → barcha kitoblarni olish
  findAll() {
    return this.booksService.findAll();                           // Service dagi findAll funksiyasi barcha kitoblarni qaytaradi
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.booksService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateBookDto: UpdateBookDto) {
    return this.booksService.update(id, updateBookDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.booksService.remove(id);
  }
}


// =============================================================

// import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';   <= bu codi

// NestJS kutubxonasidan kerakli dekorator va funksiyalarni import qilyapmiz
// Controller → classni HTTP requestlarni qabul qiladigan controller sifatida belgilaydi
// Get, Post, Patch, Delete → HTTP metodlarini aniqlash uchun ishlatiladi
// Body → request body dan ma'lumot olish uchun
// Param → route parametrini olish uchun

// ==============================================================

