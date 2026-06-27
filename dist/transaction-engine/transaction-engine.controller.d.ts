import { TransactionEngineService } from './transaction-engine.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { JwtPayload } from '../auth/decorators/current-user.decorator';
export declare class TransactionEngineController {
    private readonly transactionEngine;
    constructor(transactionEngine: TransactionEngineService);
    list(user: JwtPayload): Promise<import("../entities").TransactionEntity[]>;
    create(dto: CreateTransactionDto, user: JwtPayload): Promise<import("../entities").TransactionEntity>;
}
