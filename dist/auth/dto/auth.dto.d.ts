import { UserRole } from '../../common/enums';
export declare class RegisterDto {
    email: string;
    password: string;
    role?: UserRole;
}
export declare class LoginDto {
    email: string;
    password: string;
}
export interface AuthResponse {
    accessToken: string;
    user: {
        id: string;
        email: string;
        role: string;
        kycStatus: string;
    };
}
