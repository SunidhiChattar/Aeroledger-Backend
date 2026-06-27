import { AuthService } from './auth.service';
import { LoginDto, RegisterDto } from './dto/auth.dto';
import { JwtPayload } from './decorators/current-user.decorator';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<import("./dto/auth.dto").AuthResponse>;
    login(dto: LoginDto): Promise<import("./dto/auth.dto").AuthResponse>;
    me(user: JwtPayload): Promise<Omit<import("../entities").UserEntity, "passwordHash">>;
}
