import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { PrismaModule } from '../prisma.module'; // Vérifie bien le chemin vers ton dossier prisma

@Module({
  imports: [PrismaModule], 
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}