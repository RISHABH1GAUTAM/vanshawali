import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Country } from './entities/country.entity';
import { State } from './entities/state.entity';
import { District } from './entities/district.entity';
import { Tehsil } from './entities/tehsil.entity';
import { Village } from './entities/village.entity';

@Injectable()
export class LocationsService {
  constructor(
    @InjectRepository(Country)
    private readonly countryRepository: Repository<Country>,

    @InjectRepository(State)
    private readonly stateRepository: Repository<State>,

    @InjectRepository(District)
    private readonly districtRepository: Repository<District>,

    @InjectRepository(Tehsil)
    private readonly tehsilRepository: Repository<Tehsil>,

    @InjectRepository(Village)
    private readonly villageRepository: Repository<Village>,
  ) {}

  async getCountries() {
    return this.countryRepository.find({
      order: {
        name: 'ASC',
      },
    });
  }

  async getStates(countryId: number) {
    return this.stateRepository.find({
      where: {
        country: {
          id: countryId,
        },
      },
      order: {
        name: 'ASC',
      },
    });
  }

  async getDistricts(stateId: number) {
    return this.districtRepository.find({
      where: {
        state: {
          id: stateId,
        },
      },
      order: {
        name: 'ASC',
      },
    });
  }

  async getTehsils(districtId: number) {
    return this.tehsilRepository.find({
      where: {
        district: {
          id: districtId,
        },
      },
      order: {
        name: 'ASC',
      },
    });
  }

  async getVillages(tehsilId: number) {
    return this.villageRepository.find({
      where: {
        tehsil: {
          id: tehsilId,
        },
      },
      order: {
        name: 'ASC',
      },
    });
  }
}
