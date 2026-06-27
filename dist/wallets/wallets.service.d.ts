import { DataSource, Repository } from 'typeorm';
import { WalletEntity } from '../entities/wallet.entity';
import { TransactionEntity } from '../entities/transaction.entity';
import { TransactionCreatedEvent } from '../transaction-engine/dto/create-transaction.dto';
import { CreateWalletDto } from './dto/create-wallet.dto';
export declare class WalletsService {
    private readonly walletRepo;
    private readonly transactionRepo;
    private readonly dataSource;
    private readonly logger;
    constructor(walletRepo: Repository<WalletEntity>, transactionRepo: Repository<TransactionEntity>, dataSource: DataSource);
    applyTransactionEvent(event: TransactionCreatedEvent): Promise<void>;
    findByUserId(userId: string): Promise<WalletEntity[]>;
    findByIdForUser(walletId: string, userId: string): Promise<WalletEntity>;
    createWallet(userId: string, dto: CreateWalletDto): Promise<WalletEntity>;
    getPortfolioSummary(userId: string): Promise<{
        totalWallets: number;
        balances: WalletEntity[];
        totalUsdEstimate: number;
    }>;
}
