import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';

import { BaseEntity } from '../../common/entities/base.entity';
import { Tehsil } from './tehsil.entity';
import { Locality } from './locality.entity';
import { Pincode } from './pincode.entity';

@Entity('villages')
export class Village extends BaseEntity {
  @Column({
    length: 150,
  })
  name: string;

  @Column({
    unique: true,
    length: 50,
  })
  code: string;

  @Column({
    type: 'varchar',
    length: 150,
    nullable: true,
  })
  localName: string;

  @Column({
    type: 'integer',
    nullable: true,
  })
  census2011Code: number;

  @Column({
    type: 'integer',
    nullable: true,
  })
  villageVersion: number;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: true,
  })
  villageCategory: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: true,
  })
  villageStatus: string;

  @ManyToOne(
    () => Tehsil,
    (tehsil) => tehsil.villages,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({
    name: 'tehsil_id',
  })
  tehsil: Tehsil;

  @OneToMany(
    () => Locality,
    (locality) => locality.village,
  )
  localities: Locality[];

  @OneToMany(
    () => Pincode,
    (pincode) => pincode.village,
  )
  pincodes: Pincode[];
}