import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateOrderDto) {
    return this.prisma.order.create({
      data: {
        userId: dto.userId,
        total: dto.total,
        status: "PENDING",
        items: {
          create: dto.items.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price
          }))
        }
      },
      include: { items: true }
    });
  }

  // Utilisé par l'interface Admin
  async findAll() {
    return this.prisma.order.findMany({
      include: { 
        user: true, 
        items: { include: { product: true } } 
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  // Utilisé par l'interface Client
  async findByUser(userId: number) {
    return this.prisma.order.findMany({
      where: { userId },
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: 'desc' }
    });
  }

  // Mise à jour du statut par l'employé
  async updateStatus(id: number, status: string) {
    return this.prisma.order.update({
      where: { id },
      data: { status }
    });
  }
}