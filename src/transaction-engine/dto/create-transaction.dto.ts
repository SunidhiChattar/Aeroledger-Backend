import { IsNotEmpty, IsOptional, IsString, IsUUID, Matches } from 'class-validator';

export class CreateTransactionDto {
  @IsUUID()
  senderWalletId!: string;

  @IsUUID()
  receiverWalletId!: string;

  @IsString()
  @Matches(/^\d+(\.\d{1,4})?$/, { message: 'amount must be a decimal with up to 4 places' })
  amount!: string;

  @IsString()
  @IsNotEmpty()
  currency!: string;

  @IsOptional()
  @IsString()
  idempotencyKey?: string;
}

export interface TransactionCreatedEvent {
  eventType: 'transaction.created';
  transactionId: string;
  senderWalletId: string;
  receiverWalletId: string;
  amount: string;
  currency: string;
  idempotencyKey: string | null;
  createdAt: string;
}
