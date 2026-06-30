import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { LocationsController } from './locations.controller';
import { LocationsService } from './locations.service';

import { VillageImportService } from './imports/village-import.service';

import { Country } from './entities/country.entity';
import { State } from './entities/state.entity';
import { District } from './entities/district.entity';
import { Tehsil } from './entities/tehsil.entity';
import { Village } from './entities/village.entity';
import { Locality } from './entities/locality.entity';
import { Pincode } from './entities/pincode.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Country,
      State,
      District,
      Tehsil,
      Village,
      Locality,
      Pincode,
    ]),
  ],

  controllers: [LocationsController],

  providers: [
    LocationsService,
    VillageImportService,
  ],

  exports: [
    VillageImportService,
  ],  
})
export class LocationsModule {}