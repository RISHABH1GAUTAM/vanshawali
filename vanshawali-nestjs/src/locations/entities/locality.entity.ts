import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { BaseEntity } from '../../common/entities/base.entity';
import { Village } from './village.entity';

@Entity('localities')
export class Locality extends BaseEntity {
  @Column({
    length: 150,
  })
  name: string;

  @Column({
    length: 50,
    nullable: true,
  })
  code: string;

  @Column({
    length: 150,
    nullable: true,
  })
  localName: string;

  @ManyToOne(
    () => Village,
    (village) => village.localities,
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