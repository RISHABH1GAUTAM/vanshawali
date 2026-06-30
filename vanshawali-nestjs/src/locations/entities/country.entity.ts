import {
  Entity,
  Column,
  OneToMany,
} from 'typeorm';

import { BaseEntity } from '../../common/entities/base.entity';
import { State } from './state.entity';

@Entity('countries')
export class Country extends BaseEntity {
  @Column({
    unique: true,
    length: 100,
  })
  name: string;

  @Column({
    unique: true,
    length: 10,
  })
  code: string;

  @OneToMany(
    () => State,
    (state) => state.country,
  )
  states: State[];
}