import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import * as fs from 'fs';
import { parse } from '@fast-csv/parse';

import { Country } from '../entities/country.entity';
import { State } from '../entities/state.entity';
import { District } from '../entities/district.entity';
import { Tehsil } from '../entities/tehsil.entity';
import { Village } from '../entities/village.entity';

import {
  INDIA_COUNTRY_NAME,
  INDIA_COUNTRY_CODE,
} from '../constants/location.constants';

@Injectable()
export class VillageImportService {
  private readonly filePath =
    'C:\\Users\\Rishabh\\Downloads\\6.5L+all-villages-clean.csv'; 

  private readonly stateCache = new Map<string, State>();

  private readonly districtCache = new Map<string, District>();

  private readonly tehsilCache = new Map<string, Tehsil>();

  private readonly villageCache = new Map<string, Village>();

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

  async importVillages(): Promise<void> {
    console.log('====================================');
    console.log('LGD CSV IMPORT STARTED');
    console.log('====================================');

    const startTime = Date.now();

    let processedRows = 0;

    let country = await this.countryRepository.findOne({
      where: {
        code: INDIA_COUNTRY_CODE,
      },
    });

    if (!country) {
      const newCountry = new Country();

      newCountry.name = INDIA_COUNTRY_NAME;

      newCountry.code = INDIA_COUNTRY_CODE;

      country = await this.countryRepository.save(newCountry);

      console.log('Country Created:', country.name);
    }

    return new Promise((resolve, reject) => {
      let stream: any;
      stream = fs
        .createReadStream(this.filePath)
        .pipe(
          parse({
            headers: [
              'S.No.',
              'State Code',
              'State Name (In English)',
              'District Code',
              'District Name (In English)',
              'Sub-District Code',
              'Sub-District Name (In English)',
              'Village Code',
              'Village Version',
              'Village Name (In English)',
              'Village Name (In Local)',
              'Village Category',
              'Village Status',
              'Census 2001 Code',
              'Census 2011 Code',
            ],
            renameHeaders: false,
            ignoreEmpty: true,
          }),
        )
        .on('error', (error) => {
          console.error(error);
          reject(error);
        })

        .on('data', async (row) => {
          stream.pause();
          if (row['State Code'] === 'State Code') {
            stream.resume();
            return;
          }

          if (row['State Code'] === undefined) {
            stream.resume();
            return;
          }
          try {
            processedRows++;

            const stateCode = String(row['State Code']);

            const districtCode = String(row['District Code']);

            const tehsilCode = String(row['Sub-District Code']);

            const villageCode = String(row['Village Code']);

            let state: State | null = this.stateCache.get(stateCode) ?? null;

            if (!state) {
              state = await this.stateRepository.findOne({
                where: {
                  code: stateCode,
                },
              });

              if (!state) {
                const newState = new State();

                newState.name = row['State Name (In English)'];

                newState.code = stateCode;

                newState.country = country!;

                state = await this.stateRepository.save(newState);
              }

              this.stateCache.set(stateCode, state);
            }

            let district: District | null =
              this.districtCache.get(districtCode) ?? null;

            if (!district) {
              district = await this.districtRepository.findOne({
                where: {
                  code: districtCode,
                },
              });

              if (!district) {
                const newDistrict = new District();

                newDistrict.name = row['District Name (In English)'];

                newDistrict.code = districtCode;

                newDistrict.state = state;

                district = await this.districtRepository.save(newDistrict);
              }

              this.districtCache.set(districtCode, district);
            }

            let tehsil: Tehsil | null =
              this.tehsilCache.get(tehsilCode) ?? null;

            if (!tehsil) {
              tehsil = await this.tehsilRepository.findOne({
                where: {
                  code: tehsilCode,
                },
              });

              if (!tehsil) {
                const newTehsil = new Tehsil();

                newTehsil.name = row['Sub-District Name (In English)'];

                newTehsil.code = tehsilCode;

                newTehsil.district = district;

                tehsil = await this.tehsilRepository.save(newTehsil);
              }

              this.tehsilCache.set(tehsilCode, tehsil);
            }

            let village: Village | null =
              this.villageCache.get(villageCode) ?? null;

            if (!village) {
              village = await this.villageRepository.findOne({
                where: {
                  code: villageCode,
                },
              });

              if (!village) {
                const newVillage = new Village();

                newVillage.name = row['Village Name (In English)'] || '';

                newVillage.code = villageCode;

                newVillage.localName = row['Village Name (In Local)'] || '';

                newVillage.census2011Code =
                  Number(row['Census 2011 Code']) || 0;

                newVillage.villageVersion = Number(row['Village Version']) || 0;

                newVillage.villageCategory = row['Village Category'] || '';

                newVillage.villageStatus = row['Village Status'] || '';

                newVillage.tehsil = tehsil;

                village = await this.villageRepository.save(newVillage);
              }

              this.villageCache.set(villageCode, village);
            }

            if (processedRows % 1000 === 0) {
              console.log(`Processed: ${processedRows}`);
            }
            stream.resume();
          } catch (error) {
            console.error('Row Error:', error);

            stream.resume();
          }
        })
        .on('end', () => {
          console.log('====================================');

          console.log('IMPORT COMPLETED');

          console.log('Rows:', processedRows);

          console.log('States:', this.stateCache.size);

          console.log('Districts:', this.districtCache.size);

          console.log('Tehsils:', this.tehsilCache.size);

          console.log('Villages:', this.villageCache.size);

          console.log(
            'Time:',
            ((Date.now() - startTime) / 1000).toFixed(2),
            'seconds',
          );

          console.log('====================================');

          resolve();
        });
    });
  }
}
