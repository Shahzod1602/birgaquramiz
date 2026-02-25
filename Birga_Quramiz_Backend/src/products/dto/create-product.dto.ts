import { IsString, IsNotEmpty, IsNumber, Min, MaxLength, IsPositive } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100) // Prevent database "string too long" errors
  readonly name: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(2000) // Good for UX and DB performance
  readonly description: string;

  @IsNumber({ maxDecimalPlaces: 2 }) // Ensures price doesn't have 10 decimal places
  @Min(0)
  readonly price: number;

  @IsNumber()
  @Min(0)
  readonly stock: number;
}