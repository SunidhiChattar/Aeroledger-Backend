import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { TransactionStatus } from '../common/enums';
import { WalletEntity } from './wallet.entity';

@Entity('transactions')
@Index('idx_transactions_sender_created', ['senderWalletId', 'createdAt'])
@Index('idx_transactions_receiver_created', ['receiverWalletId', 'createdAt'])
@Index('idx_transactions_status_created', ['status', 'createdAt'])
@Index('idx_transactions_currency_created', ['currency', 'createdAt'])
@Index('idx_transactions_sender_receiver_created', [
  'senderWalletId',
  'receiverWalletId',
  'createdAt',
])
export class TransactionEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'sender_wallet_id', type: 'uuid' })
  senderWalletId!: string;

  @ManyToOne(() => WalletEntity, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'sender_wallet_id' })
  senderWallet!: WalletEntity;

  @Column({ name: 'receiver_wallet_id', type: 'uuid' })
  receiverWalletId!: string;

  @ManyToOne(() => WalletEntity, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'receiver_wallet_id' })
  receiverWallet!: WalletEntity;

  @Column({ type: 'decimal', precision: 18, scale: 4 })
  amount!: string;

  @Column({ type: 'varchar', length: 10 })
  currency!: string;

  @Column({
    type: 'enum',
    enum: TransactionStatus,
    default: TransactionStatus.PENDING,
  })
  status!: TransactionStatus;

  @Column({ name: 'idempotency_key', type: 'varchar', length: 64, nullable: true, unique: true })
  idempotencyKey!: string | null;

  @Column({ type: 'jsonb', default: {} })
  metadata!: Record<string, unknown>;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
