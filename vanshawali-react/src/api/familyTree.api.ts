import api from "./axios";

export const createFamilyTree = (data: any) =>
  api.post("/api/family-tree/create", data);

export const getMyTree = () => api.get("/api/family-tree/my-tree");

export const getMyAncestors = () => api.get("/api/family-tree/my-ancestors");

export const createAncestor = (data: any) =>
  api.post("/api/family-tree/ancestor", data);

export const searchAncestors = (params: any) =>
  api.get("/api/family-tree/search", {
    params,
  });

export const getTreeData = (treeId: number) =>
  api.get(`/api/family-tree/tree-data/${treeId}`);

export const createRelationship = (data: any) =>
  api.post("/api/family-tree/relationship", data);

export const getRelationships = (ancestorId: number) =>
  api.get(`/api/family-tree/relationships/${ancestorId}`);

export const updatePrivacy = (treeId: number, data: any) =>
  api.patch(`/api/family-tree/privacy/${treeId}`, data);

export const getMatches = () => api.get("/api/family-tree/matches");

export const acceptMatch = (matchId: number) =>
  api.patch(`/api/family-tree/match/${matchId}/accept`);

export const declineMatch = (matchId: number) =>
  api.patch(`/api/family-tree/match/${matchId}/decline`);

export const flagMatch = (matchId: number) =>
  api.patch(`/api/family-tree/match/${matchId}/flag`);

export const inviteMember = (data: any) =>
  api.post("/api/family-tree/family-account/invite", data);

export const getFamilyMembers = (accountId: number) =>
  api.get(`/api/family-tree/family-account/${accountId}/members`);

export const acceptMember = (memberId: number) =>
  api.patch(`/api/family-tree/family-account/member/${memberId}/accept`);

export const rejectMember = (memberId: number) =>
  api.patch(`/api/family-tree/family-account/member/${memberId}/reject`);

export const getMyRelationships = () =>
  api.get("/api/family-tree/my-relationships");