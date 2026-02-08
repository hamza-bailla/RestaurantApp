import { Module, Global } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // Optionnel : rend le module disponible partout sans imports répétés
@Module({
  providers: [PrismaService],
  exports: [PrismaService], // <-- Indispensable pour que OrdersService y ait accès
})
export class PrismaModule {}