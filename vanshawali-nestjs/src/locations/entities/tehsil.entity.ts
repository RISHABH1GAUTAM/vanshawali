import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';

import { BaseEntity } from '../../common/entities/base.entity';
import { District } from './district.entity';
import { Village } from './village.entity';

@Entity('tehsils')
export class Tehsil extends BaseEntity {
  @Column({
    length: 100,
  })
  name: string;

  @Column({
    unique: true,
    length: 20,
    nullable: true,
  })
  code: string;

  @ManyToOne(
    () => District,
    (district) => district.tehsils,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({
    name: 'district_id',
  })
  district: District;

  @OneToMany(
    () => Village,
    (village) => village.tehsil,
  )
  villages: Village[];
}