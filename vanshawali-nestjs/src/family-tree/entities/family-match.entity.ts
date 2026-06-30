import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('family_matches')
export class FamilyMatch {
  @PrimaryGeneratedColumn()
  match_id: number;

  @Column()
  ancestor_id_1: number;

  @Column()
  ancestor_id_2: number;

  @Column()
  family_tree_id_1: number;

  @Column()
  family_tree_id_2: number;

  @Column('decimal', {
    precision: 5,
    scale: 2,
    default: 0,
  })
  confidence_score: number;

  @Column({
    default: 'PENDING',
  })
  match_status: string;

  @Column({
    type: 'timestamp',
    nullable: true,
  })
  notified_at: Date;

  @Column({
    type: 'timestamp',
    nullable: true,
  })
  resolved_at: Date;

  @CreateDateColumn()
  created_at: Date;
}
