import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { WalletEntity } from '../entities/wallet.entity';
import { TransactionEntity } from '../entities/transaction.entity';
import { TransactionStatus } from '../common/enums';
import { TransactionCreatedEvent } from '../transaction-engine/dto/create-transaction.dto';
import { CreateWalletDto } from './dto/create-wallet.dto';

@Injectable()
export class WalletsService {
  private readonly logger = new Logger(WalletsService.name);

  constructor(
    @InjectRepository(WalletEntity)
    private readonly walletRepo: Repository<WalletEntity>,
    @InjectRepository(TransactionEntity)
    private readonly transactionRepo: Repository<TransactionEntity>,
    private readonly dataSource: DataSource,
  ) {}

  async applyTransactionEvent(event: TransactionCreatedEvent): Promise<void> {
    await this.dataSource.transaction(async (manager) => {
      const txRepo = manager.getRepository(TransactionEntity);
      const walletRepo = manager.getRepository(WalletEntity);

      const transaction = await txRepo.findOne({
        where: { id: event.transactionId },
      });

      if (!transaction) {
        throw new NotFoundException(`Transaction ${event.transactionId} not found`);
      }

      if (transaction.status === TransactionStatus.COMPLETED) {
        this.logger.warn(`Transaction ${event.transactionId} already completed — skipping`);
        return;
      }

      const sender = await walletRepo.findOne({
        where: { id: event.senderWalletId },
        lock: { mode: 'pessimistic_write' },
      });

      const receiver = await walletRepo.findOne({
        where: { id: event.receiverWalletId },
        lock: { mode: 'pessimistic_write' },
      });

      if (!sender || !receiver) {
        throw new NotFoundException('Sender or receiver wallet not found');
      }

      if (sender.currency !== event.currency || receiver.currency !== event.currency) {
        throw new BadRequestException('Currency mismatch between wallets and transaction');
      }

      const senderBalance = parseFloat(sender.balance);
      const amount = parseFloat(event.amount);

      if (senderBalance < amount) {
        await txRepo.update(event.transactionId, { status: TransactionStatus.FAILED });
        throw new BadRequestException(`Insufficient balance on wallet ${sender.id}`);
      }

      const newSenderBalance = (senderBalance - amount).toFixed(4);
      const newReceiverBalance = (parseFloat(receiver.balance) + amount).toFixed(4);

      await walletRepo.update(sender.id, { balance: newSenderBalance });
      await walletRepo.update(receiver.id, { balance: newReceiverBalance });
      await txRepo.update(event.transactionId, { status: TransactionStatus.COMPLETED });

      this.logger.log(
        `Applied ledger movement tx=${event.transactionId} amount=${event.amount} ${event.currency}`,
      );
    });
  }

  findByUserId(userId: string): Promise<WalletEntity[]> {
    return this.walletRepo.find({
      where: { userId },
      order: { currency: 'ASC' },
    });
  }

  async findByIdForUser(walletId: string, userId: string): Promise<WalletEntity> {
    const wallet = await this.walletRepo.findOne({ where: { id: walletId } });
    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }
    if (wallet.userId !== userId) {
      throw new ForbiddenException('You do not own this wallet');
    }
    return wallet;
  }

  async createWallet(userId: string, dto: CreateWalletDto): Promise<WalletEntity> {
    const currency = dto.currency.toUpperCase();
    const existing = await this.walletRepo.findOne({ where: { userId, currency } });
    if (existing) {
      throw new ConflictException(`${currency} wallet already exists`);
    }

    const wallet = this.walletRepo.create({
      userId,
      currency,
      balance: '0.0000',
    });

    return this.walletRepo.save(wallet);
  }

  async getPortfolioSummary(userId: string): Promise<{
    totalWallets: number;
    balances: WalletEntity[];
    totalUsdEstimate: number;
  }> {
    const wallets = await this.findByUserId(userId);
    const priceMap: Record<string, number> = {
      BTC: 67250,
      ETH: 3450,
      USD: 1,
      AERO: 1.42,
    };

    const totalUsdEstimate = wallets.reduce((sum, w) => {
      const price = priceMap[w.currency] ?? 1;
      return sum + parseFloat(w.balance) * price;
    }, 0);

    return {
      totalWallets: wallets.length,
      balances: wallets,
      totalUsdEstimate: parseFloat(totalUsdEstimate.toFixed(2)),
    };
  }
}
