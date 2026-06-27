import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TransactionEngineService } from './transaction-engine.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { UserRole } from '../common/enums';
import { CurrentUser, JwtPayload } from '../auth/decorators/current-user.decorator';

@Controller('transactions')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class TransactionEngineController {
  constructor(private readonly transactionEngine: TransactionEngineService) {}

  @Get()
  @Roles(UserRole.Trader, UserRole.ComplianceAdmin, UserRole.SystemAdmin)
  list(@CurrentUser() user: JwtPayload) {
    if (user.role === UserRole.ComplianceAdmin || user.role === UserRole.SystemAdmin) {
      return this.transactionEngine.findAll();
    }
    return this.transactionEngine.findByUserId(user.sub);
  }

  @Post()
  @Roles(UserRole.Trader, UserRole.SystemAdmin)
  create(@Body() dto: CreateTransactionDto, @CurrentUser() user: JwtPayload) {
    return this.transactionEngine.createTransaction(dto, user.sub);
  }
}
