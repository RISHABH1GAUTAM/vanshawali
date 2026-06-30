import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import * as bcrypt from 'bcrypt';

import { User } from './entities/user.entity';

import { CreateUserDto } from './dto/create-user.dto';

import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async getAllUsers() {
    const users = await this.userRepo.find();

    return {
      status: true,
      data: users,
    };
  }

  async getMe(userId: number) {
    const user = await this.userRepo.findOne({
      where: {
        user_id: userId,
      },
    });

    if (!user) {
      return {
        status: false,
        message: 'User not found',
      };
    }

    return {
      status: true,
      data: user,
    };
  }

  async createUser(createUserDto: CreateUserDto) {
    const existingUser = await this.userRepo.findOne({
      where: {
        email: createUserDto.email,
      },
    });

    if (existingUser) {
      return {
        status: false,
        message: 'Email already registered',
      };
    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    const newUser = this.userRepo.create({
      ...createUserDto,
      password: hashedPassword,
    });

    const savedUser = await this.userRepo.save(newUser);

    return {
      status: true,
      message: `${savedUser.full_name}, you registered successfully`,
    };
  }

  async updateProfile(userId: number, updateProfileDto: UpdateProfileDto) {
    const user = await this.userRepo.findOne({
      where: {
        user_id: userId,
      },
    });

    if (!user) {
      return {
        status: false,
        message: 'User not found',
      };
    }

    if (
      !updateProfileDto.full_name ||
      !updateProfileDto.mobile_number ||
      !updateProfileDto.gender ||
      !updateProfileDto.date_of_birth ||
      !updateProfileDto.village_id ||
      !updateProfileDto.gotra ||
      !updateProfileDto.local_address
    ) {
      return {
        status: false,
        message: 'All profile fields are required',
      };
    }

    Object.assign(user, updateProfileDto);

    user.is_profile_completed = true;

    await this.userRepo.save(user);

    return {
      status: true,
      message: 'Profile updated successfully',
    };
  }
}
