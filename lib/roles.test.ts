import { describe, it, expect } from 'vitest';
import { getLayoutForRole } from './roles';

describe('Role Layout Logic', () => {
  it('should return "platform" for a platform admin', () => {
    expect(getLayoutForRole('platform_admin')).toBe('platform');
  });

  it('should return "org" for an org owner', () => {
    expect(getLayoutForRole('org_owner')).toBe('org');
  });

  it('should return "org" for a team member (failure boundary test)', () => {
    // Even though they are not owners, they belong in the org layout
    expect(getLayoutForRole('team_member')).toBe('org');
  });
});