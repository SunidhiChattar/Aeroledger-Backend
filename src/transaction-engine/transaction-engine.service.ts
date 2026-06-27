import {
  Injectable,
  BadRequestException,
  Logger,
  Inject,
  OnModuleInit,
  Optional,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ClientKafka } from '@nestjs/microservices';
import { Repository, In } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { TransactionEntity } from '../entities/transaction.entity';
import { WalletEntity } from '../entities/wallet.entity';
import { TransactionStatus, KafkaTopic } from '../common/enums';
import {
  CreateTransactionDto,
  TransactionCreatedEvent,
} from './dto/create-transaction.dto';
import { WalletsService } from '../wallets/wallets.service';

@Injectable()
export class TransactionEngineService implements OnModuleInit {
  private readonly logger = new Logger(TransactionEngineService.name);
  private kafkaConnected = false;

  constructor(
    @InjectRepository(TransactionEntity)
    private readonly transactionRepo: Repository<TransactionEntity>,
    @InjectRepository(WalletEntity)
    private readonly walletRepo: Repository<WalletEntity>,
    private readonly walletsService: WalletsService,
    @Optional() @Inject('KAFKA_SERVICE') private readonly kafkaClient?: ClientKafka,
  ) {}

  async onModuleInit(): Promise<void> {
    if (!this.kafkaClient) {
      return;
    }
    try {
      await this.kafkaClient.connect();
      this.kafkaConnected = true;
      this.logger.log('Kafka producer connected');
    } catch (err) {
      this.logger.warn('Kafka unavailable — using synchronous ledger processing');
    }
  }

  async createTransaction(
    dto: CreateTransactionDto,
    userId: string,
  ): Promise<TransactionEntity> {
    if (dto.senderWalletId === dto.receiverWalletId) {
      throw new BadRequestException('Sender and receiver wallets must differ');
    }

    const sender = await this.walletRepo.findOne({ where: { id: dto.senderWalletId } });
    if (!sender || sender.userId !== userId) {
      throw new ForbiddenException('You do not own the sender wallet');
    }

    const receiver = await this.walletRepo.findOne({ where: { id: dto.receiverWalletId } });
    if (!receiver) {
      throw new NotFoundException('Receiver wallet not found');
    }

    if (sender.currency !== receiver.currency || sender.currency !== dto.currency.toUpperCase()) {
      throw new BadRequestException('All wallets must share the same currency');
    }

    const transaction = this.transactionRepo.create({
      id: uuidv4(),
      senderWalletId: dto.senderWalletId,
      receiverWalletId: dto.receiverWalletId,
      amount: dto.amount,
      currency: dto.currency.toUpperCase(),
      status: TransactionStatus.PENDING,
      idempotencyKey: dto.idempotencyKey ?? null,
      metadata: { initiatedBy: userId },
    });

    const saved = await this.transactionRepo.save(transaction);
    const event = this.buildEvent(saved);

    if (this.kafkaConnected && this.kafkaClient) {
      this.kafkaClient.emit(KafkaTopic.TransactionCreated, event);
      this.logger.log(`Published ${KafkaTopic.TransactionCreated} for tx ${saved.id}`);
    }

    await this.walletsService.applyTransactionEvent(event);

    return this.transactionRepo.findOneOrFail({ where: { id: saved.id } });
  }

  async findByUserId(userId: string): Promise<TransactionEntity[]> {
    const wallets = await this.walletRepo.find({ where: { userId } });
    const walletIds = wallets.map((w) => w.id);

    if (walletIds.length === 0) {
      return [];
    }

    return this.transactionRepo.find({
      where: [
        { senderWalletId: In(walletIds) },
        { receiverWalletId: In(walletIds) },
      ],
      order: { createdAt: 'DESC' },
      take: 100,
    });
  }

  async findAll(limit = 100): Promise<TransactionEntity[]> {
    return this.transactionRepo.find({
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }

  private buildEvent(saved: TransactionEntity): TransactionCreatedEvent {
    return {
      eventType: 'transaction.created',
      transactionId: saved.id,
      senderWalletId: saved.senderWalletId,
      receiverWalletId: saved.receiverWalletId,
      amount: saved.amount,
      currency: saved.currency,
      idempotencyKey: saved.idempotencyKey,
      createdAt: saved.createdAt.toISOString(),
    };
  }
}
