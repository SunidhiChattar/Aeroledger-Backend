import { Body, Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UsersService } from './users.service';
import { UpdateKycDto } from './dto/admin.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { KycStatus, UserRole } from '../common/enums';

@Controller('admin')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles(UserRole.ComplianceAdmin, UserRole.SystemAdmin)
export class UsersAdminController {
  constructor(private readonly usersService: UsersService) {}

  @Get('users')
  listUsers() {
    return this.usersService.findAll();
  }

  @Get('stats')
  async stats() {
    const [pending, approved, rejected] = await Promise.all([
      this.usersService.countByKycStatus(KycStatus.PENDING),
      this.usersService.countByKycStatus(KycStatus.APPROVED),
      this.usersService.countByKycStatus(KycStatus.REJECTED),
    ]);
    return { kyc: { pending, approved, rejected } };
  }

  @Patch('users/:id/kyc')
  updateKyc(@Param('id') id: string, @Body() dto: UpdateKycDto) {
    return this.usersService.updateKyc(id, dto);
  }
}
