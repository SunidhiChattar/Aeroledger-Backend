import { Controller, Logger } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { KafkaTopic } from '../common/enums';
import { TransactionCreatedEvent } from '../transaction-engine/dto/create-transaction.dto';
import { WalletsService } from './wallets.service';

@Controller()
export class WalletsKafkaController {
  private readonly logger = new Logger(WalletsKafkaController.name);

  constructor(private readonly walletsService: WalletsService) {}

  @EventPattern(KafkaTopic.TransactionCreated)
  async handleTransactionCreated(
    @Payload() event: TransactionCreatedEvent,
  ): Promise<void> {
    this.logger.log(`Received ${KafkaTopic.TransactionCreated}: ${event.transactionId}`);
    await this.walletsService.applyTransactionEvent(event);
  }
}
