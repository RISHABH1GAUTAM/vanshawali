import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { FamilyTreeController } from './family-tree.controller';
import { FamilyTreeService } from './family-tree.service';

import { FamilyTree } from './entities/family-tree.entity';
import { AncestorNode } from './entities/ancestor-node.entity';
import { FamilyMatch } from './entities/family-match.entity';
import { FamilyRelationship } from './entities/family-relationship.entity';
import { FamilyAccount } from './entities/family-account.entity';
import { FamilyAccountMember } from './entities/family-account-member.entity';

import { AuditLog } from './entities/audit-log.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      FamilyTree,
      AncestorNode,
      FamilyMatch,
      FamilyRelationship,
      FamilyAccount,
      FamilyAccountMember,
      AuditLog,
    ]),
  ],

  controllers: [FamilyTreeController],

  providers: [FamilyTreeService],
})
export class FamilyTreeModule {}
