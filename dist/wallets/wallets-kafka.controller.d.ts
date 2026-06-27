import { TransactionCreatedEvent } from '../transaction-engine/dto/create-transaction.dto';
import { WalletsService } from './wallets.service';
export declare class WalletsKafkaController {
    private readonly walletsService;
    private readonly logger;
    constructor(walletsService: WalletsService);
    handleTransactionCreated(event: TransactionCreatedEvent): Promise<void>;
}
