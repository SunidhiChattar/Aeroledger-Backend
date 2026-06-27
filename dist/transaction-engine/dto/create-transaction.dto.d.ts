export declare class CreateTransactionDto {
    senderWalletId: string;
    receiverWalletId: string;
    amount: string;
    currency: string;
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
