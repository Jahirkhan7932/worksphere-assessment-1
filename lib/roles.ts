export type UserRole =
  | 'platform_admin'
  | 'org_owner'
  | 'project_manager'
  | 'team_member'
  | 'auditor';

export const roleRoutes: Record<UserRole, string[]> = {
  platform_admin: ['/platform'],
  org_owner: ['/org'],
  project_manager: ['/org'],
  team_member: ['/org'],
  auditor: ['/org'],
};

export function getLayoutForRole(role: UserRole): 'platform' | 'org' {
  return role === 'platform_admin' ? 'platform' : 'org';
}