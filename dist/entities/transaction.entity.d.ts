import { TransactionStatus } from '../common/enums';
import { WalletEntity } from './wallet.entity';
export declare class TransactionEntity {
    id: string;
    senderWalletId: string;
    senderWallet: WalletEntity;
    receiverWalletId: string;
    receiverWallet: WalletEntity;
    amount: string;
    currency: string;
    status: TransactionStatus;
    idempotencyKey: string | null;
    metadata: Record<string, unknown>;
    createdAt: Date;
}
