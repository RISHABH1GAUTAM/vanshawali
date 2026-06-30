import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';

import { BaseEntity } from '../../common/entities/base.entity';
import { State } from './state.entity';
import { Tehsil } from './tehsil.entity';

@Entity('districts')
export class District extends BaseEntity {
  @Column({
    length: 100,
  })
  name: string;

  @Column({
    unique: true,
    length: 20,
  })
  code: string;

  @ManyToOne(
    () => State,
    (state) => state.districts,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({
    name: 'state_id',
  })
  state: State;

  @OneToMany(
    () => Tehsil,
    (tehsil) => tehsil.district,
  )
  tehsils: Tehsil[];
}