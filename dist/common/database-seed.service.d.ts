import { OnModuleInit } from '@nestjs/common';
import { Repository } from 'typeorm';
import { UserEntity } from '../entities/user.entity';
import { WalletEntity } from '../entities/wallet.entity';
export declare class DatabaseSeedService implements OnModuleInit {
    private readonly userRepo;
    private readonly walletRepo;
    private readonly logger;
    constructor(userRepo: Repository<UserEntity>, walletRepo: Repository<WalletEntity>);
    onModuleInit(): Promise<void>;
    private seedDemoUsers;
}
