// export class CreateOrderDto {
//   userId: number;
//   total: number;
//   items: Array<{
//     productId: number;
//     quantity: number;
//     price: number;
//   }>;
// }

export class CreateOrderDto {
  userId: number; // Entier
  total: number;
  items: OrderItemDto[];
}

export class OrderItemDto {
  productId: number; // Entier
  quantity: number;
  price: number;
}