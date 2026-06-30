import { Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';

import { VillageImportService } from './imports/village-import.service';
import { LocationsService } from './locations.service';

@Controller('locations')
export class LocationsController {
  constructor(
    private readonly villageImportService: VillageImportService,

    private readonly locationsService: LocationsService,
  ) {}

  @Get('countries')
  async getCountries() {
    return this.locationsService.getCountries();
  }

  @Get('states/:countryId')
  async getStates(
    @Param('countryId', ParseIntPipe)
    countryId: number,
  ) {
    return this.locationsService.getStates(countryId);
  }

  @Get('districts/:stateId')
  async getDistricts(
    @Param('stateId', ParseIntPipe)
    stateId: number,
  ) {
    return this.locationsService.getDistricts(stateId);
  }

  @Get('tehsils/:districtId')
  async getTehsils(
    @Param('districtId', ParseIntPipe)
    districtId: number,
  ) {
    return this.locationsService.getTehsils(districtId);
  }

  @Get('villages/:tehsilId')
  async getVillages(
    @Param('tehsilId', ParseIntPipe)
    tehsilId: number,
  ) {
    return this.locationsService.getVillages(tehsilId);
  }

  @Post('import')
  async importVillages() {
    await this.villageImportService.importVillages();

    return {
      success: true,
      message: 'Import verification completed',
    };
  }
}
