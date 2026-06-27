import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { UserEntity } from '../entities/user.entity';
import { WalletEntity } from '../entities/wallet.entity';
import { AuthResponse, LoginDto, RegisterDto } from './dto/auth.dto';
export declare class AuthService {
    private readonly userRepo;
    private readonly walletRepo;
    private readonly jwtService;
    constructor(userRepo: Repository<UserEntity>, walletRepo: Repository<WalletEntity>, jwtService: JwtService);
    register(dto: RegisterDto): Promise<AuthResponse>;
    login(dto: LoginDto): Promise<AuthResponse>;
    getProfile(userId: string): Promise<Omit<UserEntity, 'passwordHash'>>;
    private buildAuthResponse;
    private createStarterWallets;
}
