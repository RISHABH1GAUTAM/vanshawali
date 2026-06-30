import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

import { FamilyTreeService } from './family-tree.service';

import { CreateFamilyTreeDto } from './dto/create-family-tree.dto';
import { CreateAncestorNodeDto } from './dto/create-ancestor-node.dto';
import { CreateFamilyRelationshipDto } from './dto/create-family-relationship.dto';
import { SearchAncestorDto } from './dto/search-ancestor.dto';

import { Patch } from '@nestjs/common';

import { CreateFamilyMatchDto } from './dto/create-family-match.dto';

import { UpdateFamilyTreePrivacyDto } from './dto/update-family-tree-privacy.dto';

import { CreateFamilyAccountDto } from './dto/create-family-account.dto';
import { InviteFamilyMemberDto } from './dto/invite-family-member.dto';

@Controller('api/family-tree')
export class FamilyTreeController {
  constructor(private readonly familyTreeService: FamilyTreeService) {}

  @UseGuards(JwtAuthGuard)
  @Post('/create')
  async createFamilyTree(
    @Request() req,
    @Body() createFamilyTreeDto: CreateFamilyTreeDto,
  ) {
    return this.familyTreeService.createFamilyTree(
      req.user.user_id,
      createFamilyTreeDto,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('/ancestor')
  async createAncestor(
    @Request() req,
    @Body() createAncestorNodeDto: CreateAncestorNodeDto,
  ) {
    return this.familyTreeService.createAncestor(
      req.user.user_id,
      createAncestorNodeDto,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('/relationship')
  async createRelationship(
    @Body()
    createFamilyRelationshipDto: CreateFamilyRelationshipDto,
  ) {
    return this.familyTreeService.createRelationship(
      createFamilyRelationshipDto,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('/my-tree')
  async getMyTree(@Request() req) {
    return this.familyTreeService.getMyTree(req.user.user_id);
  }

  @UseGuards(JwtAuthGuard)
  @Get('/my-ancestors')
  async getMyAncestors(@Request() req) {
    return this.familyTreeService.getMyAncestors(req.user.user_id);
  }

  @UseGuards(JwtAuthGuard)
  @Get('/my-relationships')
  async getMyRelationships(@Request() req) {
    return this.familyTreeService.getMyRelationships(req.user.user_id);
  }

  @UseGuards(JwtAuthGuard)
  @Get('/relationships/:ancestorId')
  async getRelationships(
    @Param('ancestorId')
    ancestorId: string,
  ) {
    return this.familyTreeService.getRelationships(Number(ancestorId));
  }

  @Get('/search')
  async searchAncestors(
    @Query()
    searchAncestorDto: SearchAncestorDto,
  ) {
    return this.familyTreeService.searchAncestors(searchAncestorDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('/tree-data/:familyTreeId')
  async getTreeData(
    @Param('familyTreeId')
    familyTreeId: string,
  ) {
    return this.familyTreeService.getTreeData(Number(familyTreeId));
  }

  @UseGuards(JwtAuthGuard)
  @Post('/match')
  async createFamilyMatch(
    @Body()
    createFamilyMatchDto: CreateFamilyMatchDto,
  ) {
    return this.familyTreeService.createFamilyMatch(createFamilyMatchDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('/matches')
  async getFamilyMatches() {
    return this.familyTreeService.getFamilyMatches();
  }

  @UseGuards(JwtAuthGuard)
  @Patch('/match/:id/accept')
  async acceptMatch(
    @Request() req,
    @Param('id')
    id: string,
  ) {
    return this.familyTreeService.updateMatchStatus(
      req.user.user_id,
      Number(id),
      'ACCEPTED',
    );
  }

  @UseGuards(JwtAuthGuard)
  @Patch('/match/:id/decline')
  async declineMatch(
    @Request() req,
    @Param('id')
    id: string,
  ) {
    return this.familyTreeService.updateMatchStatus(
      req.user.user_id,
      Number(id),
      'DECLINED',
    );
  }

  @UseGuards(JwtAuthGuard)
  @Patch('/match/:id/flag')
  async flagMatch(
    @Request() req,
    @Param('id')
    id: string,
  ) {
    return this.familyTreeService.updateMatchStatus(
      req.user.user_id,
      Number(id),
      'FLAGGED',
    );
  }

  @UseGuards(JwtAuthGuard)
  @Patch('/privacy/:treeId')
  async updateTreePrivacy(
    @Request() req,
    @Param('treeId')
    treeId: string,
    @Body()
    updateFamilyTreePrivacyDto: UpdateFamilyTreePrivacyDto,
  ) {
    return this.familyTreeService.updateTreePrivacy(
      req.user.user_id,
      Number(treeId),
      updateFamilyTreePrivacyDto,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('/family-account/invite')
  async inviteFamilyMember(
    @Request() req,
    @Body()
    inviteFamilyMemberDto: InviteFamilyMemberDto,
  ) {
    return this.familyTreeService.inviteFamilyMember(
      req.user.user_id,
      inviteFamilyMemberDto,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('/family-account/:id/members')
  async getFamilyMembers(
    @Request() req,
    @Param('id')
    id: string,
  ) {
    return this.familyTreeService.getFamilyMembers(
      req.user.user_id,
      Number(id),
    );
  }

  @UseGuards(JwtAuthGuard)
  @Patch('/family-account/member/:id/accept')
  async acceptFamilyMember(
    @Request() req,
    @Param('id')
    id: string,
  ) {
    return this.familyTreeService.updateFamilyMemberStatus(
      req.user.user_id,
      Number(id),
      'ACCEPTED',
    );
  }

  @UseGuards(JwtAuthGuard)
  @Patch('/family-account/member/:id/reject')
  async rejectFamilyMember(
    @Request() req,
    @Param('id')
    id: string,
  ) {
    return this.familyTreeService.updateFamilyMemberStatus(
      req.user.user_id,
      Number(id),
      'REJECTED',
    );
  }
}
