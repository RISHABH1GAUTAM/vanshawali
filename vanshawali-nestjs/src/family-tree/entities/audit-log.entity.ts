import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn()
  audit_log_id: number;

  @Column()
  user_id: number;
  
  @Column()
  action_type: string;

  @Column()
  entity_type: string;

  @Column()
  entity_id: number;

  @Column({
    nullable: true,
  })
  description: string;

  @CreateDateColumn()
  created_at: Date;
}
