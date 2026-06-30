import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';

import { BaseEntity } from '../../common/entities/base.entity';
import { Country } from './country.entity';
import { District } from './district.entity';

@Entity('states')
export class State extends BaseEntity {
  @Column({
    length: 100,
  })
  name: string;

  @Column({
    unique: true,
    length: 10,
  })
  code: string;

  @ManyToOne(
    () => Country,
    (country) => country.states,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({
    name: 'country_id',
  })
  country: Country;

  @OneToMany(
    () => District,
    (district) => district.state,
  )
  districts: District[];
}