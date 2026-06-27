import { Request } from 'express';
import { UserRole } from '../../common/enums';
export interface JwtPayload {
    sub: string;
    email: string;
    role: UserRole;
    kycStatus: string;
}
export interface AuthenticatedRequest extends Request {
    user: JwtPayload;
}
export declare const CurrentUser: (...dataOrPipes: unknown[]) => ParameterDecorator;
