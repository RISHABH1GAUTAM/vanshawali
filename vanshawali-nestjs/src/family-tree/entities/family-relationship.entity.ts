import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('family_relationships')
export class FamilyRelationship {
  @PrimaryGeneratedColumn()
  relationship_id: number;

  @Column()
  family_tree_id: number;

  @Column()
  ancestor_id_1: number;

  @Column()
  ancestor_id_2: number;

  @Column()
  relationship_type: string;

  @CreateDateColumn()
  created_at: Date;
}
