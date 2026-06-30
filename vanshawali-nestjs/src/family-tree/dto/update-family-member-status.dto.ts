import { IsIn } from 'class-validator';

export class UpdateFamilyMemberStatusDto {
  @IsIn(['ACCEPTED', 'REJECTED'])
  status: string;
}
