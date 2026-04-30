import { IsNotEmpty, IsNumber,IsString } from 'class-validator';

export class CartDto {
  @IsNumber()
  productId: number;

  // @IsString()
  // @IsNotEmpty()
  // name: string;
}