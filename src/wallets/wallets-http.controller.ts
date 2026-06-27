import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { WalletsService } from './wallets.service';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { CurrentUser, JwtPayload } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { UserRole } from '../common/enums';

@Controller('wallets')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class WalletsHttpController {
  constructor(private readonly walletsService: WalletsService) {}

  @Get()
  @Roles(UserRole.Trader, UserRole.ComplianceAdmin, UserRole.SystemAdmin)
  list(@CurrentUser() user: JwtPayload) {
    return this.walletsService.findByUserId(user.sub);
  }

  @Get('portfolio')
  @Roles(UserRole.Trader, UserRole.ComplianceAdmin, UserRole.SystemAdmin)
  portfolio(@CurrentUser() user: JwtPayload) {
    return this.walletsService.getPortfolioSummary(user.sub);
  }

  @Get(':id')
  @Roles(UserRole.Trader, UserRole.ComplianceAdmin, UserRole.SystemAdmin)
  getOne(@Param('id') id: string, @CurrentUser() user: JwtPayload) {
    return this.walletsService.findByIdForUser(id, user.sub);
  }

  @Post()
  @Roles(UserRole.Trader, UserRole.SystemAdmin)
  create(@Body() dto: CreateWalletDto, @CurrentUser() user: JwtPayload) {
    return this.walletsService.createWallet(user.sub, dto);
  }
}
