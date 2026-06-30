import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { BaseEntity } from '../../common/entities/base.entity';
import { Village } from './village.entity';

@Entity('pincodes')
export class Pincode extends BaseEntity {
  @Column({
    length: 10,
  })
  pincode: string;

  @ManyToOne(
    () => Village,
    (village) => village.pincodes,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({
    name: 'village_id',
  })
  village: Village;
}