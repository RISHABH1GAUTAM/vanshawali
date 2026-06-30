import { IsIn } from 'class-validator';

export class UpdateFamilyTreePrivacyDto {
  @IsIn(['PUBLIC', 'COMMUNITY', 'PRIVATE'])
  visibility_level: string;
}
