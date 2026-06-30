import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('ancestor_nodes')
export class AncestorNode {
  @PrimaryGeneratedColumn()
  ancestor_id: number;

  @Column()
  family_tree_id: number;

  @Column()
  added_by_user_id: number;

  @Column()
  full_name: string;

  @Column()
  full_name_normalized: string;

  @Column()
  generation_level: number;

  @Column({
    nullable: true,
  })
  father_id: number;

  @Column({
    nullable: true,
  })
  mother_id: number;

  @Column({
    nullable: true,
  })
  spouse_id: number;

  @Column()
  gender: string;

  @Column()
  relationship_type: string;

  @Column({
    nullable: true,
  })
  birth_year_approx: number;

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
  occupation: string;

  @Column({
    nullable: true,
  })
  spouse_names: string;

  @Column({
    nullable: true,
  })
  source_of_information: string;

  @Column({
    nullable: true,
  })
  additional_notes: string;

  @Column({
    default: true,
  })
  is_living: boolean;

  @Column({
    nullable: true,
  })
  district_id: string;

  @Column({
    nullable: true,
  })
  state_id: string;

  @CreateDateColumn()
  created_at: Date;
}

