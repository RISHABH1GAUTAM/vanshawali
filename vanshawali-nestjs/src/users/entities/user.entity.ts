import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  user_id: number;

  @Column({
    nullable: true,
  })
  full_name: string;

  @Column({
    unique: true,
  })
  email: string;

  @Column({
    select: false,
  })
  password: string;

  @Column({
    nullable: true,
  })
  mobile_number: string;

  @Column({
    nullable: true,
  })
  gender: string;

  @Column({
    nullable: true,
  })
  date_of_birth: Date;

  @Column({
    nullable: true,
  })
  village_id: string;

  @Column({
    nullable: true,
  })
  gotra: string;

  @Column({
    nullable: true,
  })
  local_address: string;

  @Column({
    default: false,
  })
  is_profile_completed: boolean;

  @Column({
    default: 'PENDING',
  })
  kyc_status: string;

  @CreateDateColumn()
  created_at: Date;
}
