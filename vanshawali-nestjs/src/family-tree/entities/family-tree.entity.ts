import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('family_trees')
export class FamilyTree {
  @PrimaryGeneratedColumn()
  family_tree_id: number;

  @Column()
  tree_name: string;

  @Column()
  created_by_user_id: number;

  @Column({
    nullable: true,
  })
  description: string;

  @Column({
    default: 'PUBLIC',
  })
  visibility_level: string;

  @CreateDateColumn()
  created_at: Date;
}
