import { KycStatus, UserRole } from '../common/enums';
import { WalletEntity } from './wallet.entity';
export declare class UserEntity {
    id: string;
    email: string;
    passwordHash: string;
    role: UserRole;
    kycStatus: KycStatus;
    wallets: WalletEntity[];
    createdAt: Date;
    updatedAt: Date;
}
