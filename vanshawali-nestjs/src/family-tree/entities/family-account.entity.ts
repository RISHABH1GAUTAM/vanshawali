import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('family_accounts')
export class FamilyAccount {
  @PrimaryGeneratedColumn()
  family_account_id: number;

  @Column({
    unique: true,
  })
  family_tree_id: number;

  @Column()
  administrator_user_id: number;

  @CreateDateColumn()
  created_at: Date;
}
