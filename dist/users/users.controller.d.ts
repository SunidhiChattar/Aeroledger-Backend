import { UsersService } from './users.service';
import { UpdateKycDto } from './dto/admin.dto';
export declare class UsersAdminController {
    private readonly usersService;
    constructor(usersService: UsersService);
    listUsers(): Promise<import("../entities").UserEntity[]>;
    stats(): Promise<{
        kyc: {
            pending: number;
            approved: number;
            rejected: number;
        };
    }>;
    updateKyc(id: string, dto: UpdateKycDto): Promise<import("../entities").UserEntity>;
}
