import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import * as bcrypt from 'bcrypt';

import { JwtService } from '@nestjs/jwt';

import { User } from '../users/entities/user.entity';

import { RegisterUserDto } from './dto/register-user.dto';

import { LoginUserDto } from './dto/login-user.dto';

import { FamilyTree } from '../family-tree/entities/family-tree.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,

    @InjectRepository(FamilyTree)
    private readonly familyTreeRepo: Repository<FamilyTree>,

    private readonly jwtService: JwtService,
  ) {}

  async registerUser(registerUserDto: RegisterUserDto) {
    const existingUser = await this.userRepo.findOne({
      where: {
        email: registerUserDto.email,
      },
    });

    if (existingUser) {
      return {
        status: false,
        message: 'Email already registered',
      };
    }

    if (registerUserDto.password !== registerUserDto.confirm_password) {
      return {
        status: false,
        message: 'Password and Confirm Password do not match',
      };
    }

    const hashedPassword = await bcrypt.hash(registerUserDto.password, 10);

    const newUser = this.userRepo.create({
      email: registerUserDto.email,

      password: hashedPassword,
    });

    const savedUser = await this.userRepo.save(newUser);

    await this.familyTreeRepo.save({
      tree_name: `${savedUser.email.split('@')[0]}'s Family Tree`,
      description: 'Default Family Tree',
      visibility_level: 'PRIVATE',
      created_by_user_id: savedUser.user_id,
    });

    return {
      status: true,
      message: 'Registration successful',
    };
  }

  async loginUser(loginUserDto: LoginUserDto) {
    const user = await this.userRepo
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.email = :email', {
        email: loginUserDto.email,
      })
      .getOne();

    if (!user) {
      return {
        status: false,
        message: 'Invalid email or password',
      };
    }

    const isPasswordValid = await bcrypt.compare(
      loginUserDto.password,
      user.password,
    );

    if (!isPasswordValid) {
      return {
        status: false,
        message: 'Invalid email or password',
      };
    }

    const payload = {
      user_id: user.user_id,

      email: user.email,
    };

    const access_token = this.jwtService.sign(payload);

    return {
      status: true,
      message: 'Login successful',
      access_token,
    };
  }
}
