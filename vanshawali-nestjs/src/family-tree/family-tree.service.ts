import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { FamilyTree } from './entities/family-tree.entity';
import { AncestorNode } from './entities/ancestor-node.entity';
import { FamilyRelationship } from './entities/family-relationship.entity';

import { CreateFamilyTreeDto } from './dto/create-family-tree.dto';
import { CreateAncestorNodeDto } from './dto/create-ancestor-node.dto';
import { CreateFamilyRelationshipDto } from './dto/create-family-relationship.dto';
import { SearchAncestorDto } from './dto/search-ancestor.dto';

import { FamilyMatch } from './entities/family-match.entity';

import { CreateFamilyMatchDto } from './dto/create-family-match.dto';
import { UpdateFamilyMatchStatusDto } from './dto/update-family-match-status.dto';

import { UpdateFamilyTreePrivacyDto } from './dto/update-family-tree-privacy.dto';

import { FamilyAccount } from './entities/family-account.entity';
import { FamilyAccountMember } from './entities/family-account-member.entity';

import { CreateFamilyAccountDto } from './dto/create-family-account.dto';
import { InviteFamilyMemberDto } from './dto/invite-family-member.dto';

import { AuditLog } from './entities/audit-log.entity';

@Injectable()
export class FamilyTreeService {
  constructor(
    @InjectRepository(FamilyTree)
    private readonly familyTreeRepo: Repository<FamilyTree>,

    @InjectRepository(AncestorNode)
    private readonly ancestorRepo: Repository<AncestorNode>,

    @InjectRepository(FamilyRelationship)
    private readonly relationshipRepo: Repository<FamilyRelationship>,

    @InjectRepository(FamilyMatch)
    private readonly familyMatchRepo: Repository<FamilyMatch>,

    @InjectRepository(FamilyAccount)
    private readonly familyAccountRepo: Repository<FamilyAccount>,

    @InjectRepository(FamilyAccountMember)
    private readonly familyAccountMemberRepo: Repository<FamilyAccountMember>,

    @InjectRepository(AuditLog)
    private readonly auditLogRepo: Repository<AuditLog>,
  ) {}

  async createFamilyTree(
    userId: number,
    createFamilyTreeDto: CreateFamilyTreeDto,
  ) {
    const existingTree = await this.familyTreeRepo.findOne({
      where: {
        created_by_user_id: userId,
      },
    });

    if (existingTree) {
      return {
        status: false,
        message: 'Family tree already exists',
      };
    }

    const familyTree = this.familyTreeRepo.create({
      ...createFamilyTreeDto,
      created_by_user_id: userId,
    });

    const savedTree = await this.familyTreeRepo.save(familyTree);

    await this.createAuditLog(
      userId,
      'CREATE',
      'FAMILY_TREE',
      savedTree.family_tree_id,
      'Family tree created',
    );

    return {
      status: true,
      message: 'Family tree created successfully',
      data: savedTree,
    };
  }

  async createAncestor(
    userId: number,
    createAncestorNodeDto: CreateAncestorNodeDto,
  ) {
    const familyTree = await this.familyTreeRepo.findOne({
      where: {
        family_tree_id: createAncestorNodeDto.family_tree_id,
      },
    });

    if (!familyTree) {
      return {
        status: false,
        message: 'Family tree not found',
      };
    }

    if (familyTree.created_by_user_id !== userId) {
      return {
        status: false,
        message: 'Unauthorized family tree access',
      };
    }

    const ancestor = this.ancestorRepo.create({
      ...createAncestorNodeDto,

      added_by_user_id: userId,

      full_name_normalized: createAncestorNodeDto.full_name
        .trim()
        .toLowerCase(),
    });

    const savedAncestor = await this.ancestorRepo.save(ancestor);

    await this.createAuditLog(
      userId,
      'CREATE',
      'ANCESTOR',
      savedAncestor.ancestor_id,
      'Ancestor created',
    );

    return {
      status: true,
      message: 'Ancestor created successfully',
      data: savedAncestor,
    };
  }

  async createRelationship(
    createFamilyRelationshipDto: CreateFamilyRelationshipDto,
  ) {
    const ancestor1 = await this.ancestorRepo.findOne({
      where: {
        ancestor_id: createFamilyRelationshipDto.ancestor_id_1,
      },
    });

    if (!ancestor1) {
      return {
        status: false,
        message: 'Ancestor 1 not found',
      };
    }

    const ancestor2 = await this.ancestorRepo.findOne({
      where: {
        ancestor_id: createFamilyRelationshipDto.ancestor_id_2,
      },
    });

    if (!ancestor2) {
      return {
        status: false,
        message: 'Ancestor 2 not found',
      };
    }

    if (ancestor1.family_tree_id !== ancestor2.family_tree_id) {
      return {
        status: false,
        message: 'Ancestors must belong to the same family tree',
      };
    }

    const existingRelationship = await this.relationshipRepo.findOne({
      where: {
        family_tree_id: createFamilyRelationshipDto.family_tree_id,

        ancestor_id_1: createFamilyRelationshipDto.ancestor_id_1,

        ancestor_id_2: createFamilyRelationshipDto.ancestor_id_2,

        relationship_type: createFamilyRelationshipDto.relationship_type,
      },
    });

    if (existingRelationship) {
      return {
        status: false,
        message: 'Relationship already exists',
      };
    }

    const relationship = this.relationshipRepo.create(
      createFamilyRelationshipDto,
    );

    const savedRelationship = await this.relationshipRepo.save(relationship);

    return {
      status: true,
      message: 'Relationship created successfully',
      data: savedRelationship,
    };
  }

  async getRelationships(ancestorId: number) {
    const relationships = await this.relationshipRepo.find({
      where: [
        {
          ancestor_id_1: ancestorId,
        },
        {
          ancestor_id_2: ancestorId,
        },
      ],
    });

    return {
      status: true,
      data: relationships,
    };
  }

  async getMyTree(userId: number) {
    let tree = await this.familyTreeRepo.findOne({
      where: {
        created_by_user_id: userId,
      },
    });

    if (!tree) {
      tree = await this.familyTreeRepo.save({
        tree_name: 'My Family Tree',
        description: 'Auto generated family tree',
        visibility_level: 'PRIVATE',
        created_by_user_id: userId,
      });
    }

    return {
      status: true,
      data: tree,
    };
  }

  async getMyAncestors(userId: number) {
    const tree = await this.familyTreeRepo.findOne({
      where: {
        created_by_user_id: userId,
      },
    });

    if (!tree) {
      return {
        status: false,
        message: 'Family tree not found',
      };
    }

    const ancestors = await this.ancestorRepo.find({
      where: {
        family_tree_id: tree.family_tree_id,
      },
      order: {
        generation_level: 'ASC',
      },
    });

    return {
      status: true,
      data: ancestors,
    };
  }

  async getMyRelationships(userId: number) {
    const tree = await this.familyTreeRepo.findOne({
      where: {
        created_by_user_id: userId,
      },
    });

    if (!tree) {
      return {
        status: false,
        message: 'Family tree not found',
      };
    }

    const relationships = await this.relationshipRepo.find({
      where: {
        family_tree_id: tree.family_tree_id,
      },
    });

    return {
      status: true,
      data: relationships,
    };
  }

  async searchAncestors(searchAncestorDto: SearchAncestorDto) {
    const queryBuilder = this.ancestorRepo
      .createQueryBuilder('ancestor')
      .innerJoin(
        FamilyTree,
        'family_tree',
        'family_tree.family_tree_id = ancestor.family_tree_id',
      );

    queryBuilder.andWhere('family_tree.visibility_level != :privacy', {
      privacy: 'PRIVATE',
    });

    if (searchAncestorDto.name) {
      queryBuilder.andWhere('LOWER(ancestor.full_name) LIKE LOWER(:name)', {
        name: `%${searchAncestorDto.name}%`,
      });
    }

    if (searchAncestorDto.village_id) {
      queryBuilder.andWhere('ancestor.village_id = :village_id', {
        village_id: searchAncestorDto.village_id,
      });
    }

    if (searchAncestorDto.district_id) {
      queryBuilder.andWhere('ancestor.district_id = :district_id', {
        district_id: searchAncestorDto.district_id,
      });
    }

    if (searchAncestorDto.gotra) {
      queryBuilder.andWhere('LOWER(ancestor.gotra)=LOWER(:gotra)', {
        gotra: searchAncestorDto.gotra,
      });
    }

    if (searchAncestorDto.generation_level) {
      queryBuilder.andWhere('ancestor.generation_level = :generation_level', {
        generation_level: Number(searchAncestorDto.generation_level),
      });
    }

    const ancestors = await queryBuilder.getMany();

    return {
      status: true,
      total_records: ancestors.length,
      data: ancestors,
    };
  }

  async getTreeData(familyTreeId: number) {
    const familyTree = await this.familyTreeRepo.findOne({
      where: {
        family_tree_id: familyTreeId,
      },
    });

    if (!familyTree) {
      return {
        status: false,
        message: 'Family tree not found',
      };
    }

    if (familyTree.visibility_level === 'PRIVATE') {
      return {
        status: false,
        message: 'This family tree is private',
      };
    }

    const nodes = await this.ancestorRepo.find({
      where: {
        family_tree_id: familyTreeId,
      },
    });

    const relationships = await this.relationshipRepo.find({
      where: {
        family_tree_id: familyTreeId,
      },
    });

    return {
      status: true,
      family_tree: familyTree,
      nodes,
      relationships,
    };
  }

  async updateTreePrivacy(
    userId: number,
    familyTreeId: number,
    updateFamilyTreePrivacyDto: UpdateFamilyTreePrivacyDto,
  ) {
    const familyTree = await this.familyTreeRepo.findOne({
      where: {
        family_tree_id: familyTreeId,
      },
    });

    if (!familyTree) {
      return {
        status: false,
        message: 'Family tree not found',
      };
    }

    if (familyTree.created_by_user_id !== userId) {
      return {
        status: false,
        message: 'Unauthorized access',
      };
    }

    familyTree.visibility_level = updateFamilyTreePrivacyDto.visibility_level;

    const updatedTree = await this.familyTreeRepo.save(familyTree);

    return {
      status: true,
      message: 'Privacy updated successfully',
      data: updatedTree,
    };
  }

  async createFamilyMatch(createFamilyMatchDto: CreateFamilyMatchDto) {
    const familyMatch = this.familyMatchRepo.create({
      ...createFamilyMatchDto,
      match_status: 'PENDING',
    });

    const savedMatch = await this.familyMatchRepo.save(familyMatch);

    return {
      status: true,
      message: 'Family match created successfully',
      data: savedMatch,
    };
  }

  async getFamilyMatches() {
    const matches = await this.familyMatchRepo.find({
      order: {
        created_at: 'DESC',
      },
    });

    return {
      status: true,
      total_records: matches.length,
      data: matches,
    };
  }

  async updateMatchStatus(
    userId: number,
    matchId: number,
    matchStatus: string,
  ) {
    const match = await this.familyMatchRepo.findOne({
      where: {
        match_id: matchId,
      },
    });

    if (!match) {
      return {
        status: false,
        message: 'Match not found',
      };
    }

    const familyTree1 = await this.familyTreeRepo.findOne({
      where: {
        family_tree_id: match.family_tree_id_1,
      },
    });

    const familyTree2 = await this.familyTreeRepo.findOne({
      where: {
        family_tree_id: match.family_tree_id_2,
      },
    });

    if (!familyTree1 || !familyTree2) {
      return {
        status: false,
        message: 'Associated family tree not found',
      };
    }

    const isAuthorized =
      familyTree1.created_by_user_id === userId ||
      familyTree2.created_by_user_id === userId;

    if (!isAuthorized) {
      return {
        status: false,
        message: 'Unauthorized access',
      };
    }

    match.match_status = matchStatus;
    match.resolved_at = new Date();

    const updatedMatch = await this.familyMatchRepo.save(match);

    await this.createAuditLog(
      userId,
      'UPDATE',
      'FAMILY_MATCH',
      match.match_id,
      `Match status changed to ${matchStatus}`,
    );

    return {
      status: true,
      message: `Match ${matchStatus.toLowerCase()} successfully`,
      data: updatedMatch,
    };
  }

  async createFamilyAccount(
    userId: number,
    createFamilyAccountDto: CreateFamilyAccountDto,
  ) {
    const familyTree = await this.familyTreeRepo.findOne({
      where: {
        family_tree_id: createFamilyAccountDto.family_tree_id,
      },
    });

    if (!familyTree) {
      return {
        status: false,
        message: 'Family tree not found',
      };
    }

    if (familyTree.created_by_user_id !== userId) {
      return {
        status: false,
        message: 'Unauthorized access',
      };
    }

    const existingAccount = await this.familyAccountRepo.findOne({
      where: {
        family_tree_id: createFamilyAccountDto.family_tree_id,
      },
    });

    if (existingAccount) {
      return {
        status: false,
        message: 'Family account already exists',
      };
    }

    const familyAccount = this.familyAccountRepo.create({
      family_tree_id: createFamilyAccountDto.family_tree_id,
      administrator_user_id: userId,
    });

    const savedAccount = await this.familyAccountRepo.save(familyAccount);

    return {
      status: true,
      message: 'Family account created successfully',
      data: savedAccount,
    };
  }

  async inviteFamilyMember(
    userId: number,
    inviteFamilyMemberDto: InviteFamilyMemberDto,
  ) {
    const familyAccount = await this.familyAccountRepo.findOne({
      where: {
        family_account_id: inviteFamilyMemberDto.family_account_id,
      },
    });

    if (!familyAccount) {
      return {
        status: false,
        message: 'Family account not found',
      };
    }

    if (familyAccount.administrator_user_id !== userId) {
      return {
        status: false,
        message: 'Only family account administrator can invite members',
      };
    }

    const existingMember = await this.familyAccountMemberRepo.findOne({
      where: {
        family_account_id: inviteFamilyMemberDto.family_account_id,

        user_id: inviteFamilyMemberDto.user_id,
      },
    });

    if (existingMember) {
      return {
        status: false,
        message: 'User is already invited to this family account',
      };
    }

    const member = this.familyAccountMemberRepo.create({
      family_account_id: inviteFamilyMemberDto.family_account_id,

      user_id: inviteFamilyMemberDto.user_id,

      role: inviteFamilyMemberDto.role,

      status: 'PENDING',
    });

    const savedMember = await this.familyAccountMemberRepo.save(member);

    return {
      status: true,
      message: 'Member invited successfully',
      data: savedMember,
    };
  }

  async getFamilyMembers(userId: number, familyAccountId: number) {
    const familyAccount = await this.familyAccountRepo.findOne({
      where: {
        family_account_id: familyAccountId,
      },
    });

    if (!familyAccount) {
      return {
        status: false,
        message: 'Family account not found',
      };
    }

    const isAdmin = familyAccount.administrator_user_id === userId;

    const membership = await this.familyAccountMemberRepo.findOne({
      where: {
        family_account_id: familyAccountId,
        user_id: userId,
        status: 'ACCEPTED',
      },
    });

    if (!isAdmin && !membership) {
      return {
        status: false,
        message: 'Unauthorized access',
      };
    }

    const members = await this.familyAccountMemberRepo.find({
      where: {
        family_account_id: familyAccountId,
      },
    });

    return {
      status: true,
      total_records: members.length,
      data: members,
    };
  }

  async updateFamilyMemberStatus(
    userId: number,
    memberId: number,
    status: string,
  ) {
    const member = await this.familyAccountMemberRepo.findOne({
      where: {
        member_id: memberId,
      },
    });

    if (!member) {
      return {
        status: false,
        message: 'Member not found',
      };
    }

    const familyAccount = await this.familyAccountRepo.findOne({
      where: {
        family_account_id: member.family_account_id,
      },
    });

    if (!familyAccount) {
      return {
        status: false,
        message: 'Family account not found',
      };
    }

    if (familyAccount.administrator_user_id !== userId) {
      return {
        status: false,
        message: 'Only administrator can manage members',
      };
    }

    member.status = status;

    const updatedMember = await this.familyAccountMemberRepo.save(member);

    return {
      status: true,
      message: `Member ${status.toLowerCase()} successfully`,
      data: updatedMember,
    };
  }

  async createAuditLog(
    userId: number,
    actionType: string,
    entityType: string,
    entityId: number,
    description: string,
  ) {
    const auditLog = this.auditLogRepo.create({
      user_id: userId,
      action_type: actionType,
      entity_type: entityType,
      entity_id: entityId,
      description,
    });

    await this.auditLogRepo.save(auditLog);
  }
}
