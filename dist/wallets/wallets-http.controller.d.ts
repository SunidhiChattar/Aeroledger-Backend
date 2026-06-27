import { WalletsService } from './wallets.service';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { JwtPayload } from '../auth/decorators/current-user.decorator';
export declare class WalletsHttpController {
    private readonly walletsService;
    constructor(walletsService: WalletsService);
    list(user: JwtPayload): Promise<import("../entities").WalletEntity[]>;
    portfolio(user: JwtPayload): Promise<{
        totalWallets: number;
        balances: import("../entities").WalletEntity[];
        totalUsdEstimate: number;
    }>;
    getOne(id: string, user: JwtPayload): Promise<import("../entities").WalletEntity>;
    create(dto: CreateWalletDto, user: JwtPayload): Promise<import("../entities").WalletEntity>;
}
