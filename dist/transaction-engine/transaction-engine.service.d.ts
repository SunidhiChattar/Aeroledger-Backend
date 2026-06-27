import { OnModuleInit } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { Repository } from 'typeorm';
import { TransactionEntity } from '../entities/transaction.entity';
import { WalletEntity } from '../entities/wallet.entity';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { WalletsService } from '../wallets/wallets.service';
export declare class TransactionEngineService implements OnModuleInit {
    private readonly transactionRepo;
    private readonly walletRepo;
    private readonly walletsService;
    private readonly kafkaClient?;
    private readonly logger;
    private kafkaConnected;
    constructor(transactionRepo: Repository<TransactionEntity>, walletRepo: Repository<WalletEntity>, walletsService: WalletsService, kafkaClient?: ClientKafka | undefined);
    onModuleInit(): Promise<void>;
    createTransaction(dto: CreateTransactionDto, userId: string): Promise<TransactionEntity>;
    findByUserId(userId: string): Promise<TransactionEntity[]>;
    findAll(limit?: number): Promise<TransactionEntity[]>;
    private buildEvent;
}
