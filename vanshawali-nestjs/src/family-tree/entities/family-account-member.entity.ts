import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Unique,
} from 'typeorm';

@Unique('UQ_FAMILY_ACCOUNT_MEMBER', ['family_account_id', 'user_id'])
@Entity('family_account_members')
export class FamilyAccountMember {
  @PrimaryGeneratedColumn()
  member_id: number;

  @Column()
  family_account_id: number;

  @Column()
  user_id: number;

  @Column({
    default: 'VIEWER',
  })
  role: string;

  @Column({
    default: 'PENDING',
  })
  status: string;

  @CreateDateColumn()
  created_at: Date;
}
