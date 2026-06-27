import { IsEnum, IsUUID } from 'class-validator';
import { KycStatus } from '../../common/enums';

export class UpdateKycDto {
  @IsEnum(KycStatus)
  kycStatus!: KycStatus;
}

export class AdminUserQuery {
  @IsUUID()
  userId!: string;
}
