import { Repository } from 'typeorm';
import { UserEntity } from '../entities/user.entity';
import { KycStatus } from '../common/enums';
import { UpdateKycDto } from './dto/admin.dto';
export declare class UsersService {
    private readonly userRepo;
    constructor(userRepo: Repository<UserEntity>);
    findAll(): Promise<UserEntity[]>;
    updateKyc(userId: string, dto: UpdateKycDto): Promise<UserEntity>;
    countByKycStatus(status: KycStatus): Promise<number>;
}
