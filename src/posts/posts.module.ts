import { Module } from '@nestjs/common';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { PrismaService } from 'src/prisma/prisma.service'; // 1. Adicionado o import do Prisma

@Module({
  controllers: [PostsController],
  providers: [PostsService, PrismaService], // 2. Adicionado o PrismaService aqui!
})
export class PostsModule {}