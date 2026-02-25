import {
  IsArray,
  ArrayNotEmpty,
  ValidateNested,
  IsUUID,
  IsInt,
  Min,
  IsNotEmpty,
} from 'class-validator';
import { Type } from 'class-transformer';

// 1. Consider making these classes 'readonly' to ensure immutability
export class OrderItemDto {
  @IsUUID('4') // Specify version for stricter validation
  @IsNotEmpty()
  readonly productId: string;

  // No need for @Type(() => Number) if your ValidationPipe 
  // has 'enableImplicitConversion: true'
  @IsInt()
  @Min(1)
  readonly quantity: number;
}

export class CreateOrderDto {
  @IsArray()
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto) // Required for nested transformation
  readonly items: OrderItemDto[];
}