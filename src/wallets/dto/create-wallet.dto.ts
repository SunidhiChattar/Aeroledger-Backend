import { IsIn, IsNotEmpty, IsString } from 'class-validator';

export class CreateWalletDto {
  @IsString()
  @IsNotEmpty()
  @IsIn(['BTC', 'ETH', 'USD', 'AERO'])
  currency!: string;
}
