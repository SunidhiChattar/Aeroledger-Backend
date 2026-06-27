import { UserEntity } from './user.entity';
export declare class WalletEntity {
    id: string;
    userId: string;
    user: UserEntity;
    currency: string;
    balance: string;
    createdAt: Date;
    updatedAt: Date;
}
