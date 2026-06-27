import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from '../entities/user.entity';
import { KycStatus } from '../common/enums';
import { UpdateKycDto } from './dto/admin.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
  ) {}

  findAll(): Promise<UserEntity[]> {
    return this.userRepo.find({
      order: { createdAt: 'DESC' },
      select: ['id', 'email', 'role', 'kycStatus', 'createdAt', 'updatedAt'],
    });
  }

  async updateKyc(userId: string, dto: UpdateKycDto): Promise<UserEntity> {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    user.kycStatus = dto.kycStatus;
    const saved = await this.userRepo.save(user);
    const { passwordHash: _, ...safe } = saved;
    return safe as UserEntity;
  }

  countByKycStatus(status: KycStatus): Promise<number> {
    return this.userRepo.count({ where: { kycStatus: status } });
  }
}
