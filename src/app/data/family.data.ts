export interface FamilyMember {
  relation: string;
  /** Optional: leave out to show only the relation. */
  name?: string;
  role: string;
  about: string;
  icon: string;
}

export const FAMILY_INTRO = 'The people behind the work, and the reason it is worth doing well.';

/**
 * Edit this list to change the Family tab. Add one object per family member.
 * Example: { relation: 'Son', name: 'Name', role: 'Student', about: 'A line about him.', icon: 'heart' }
 */
export const FAMILY: FamilyMember[] = [
  {
    relation: 'Spouse',
    role: 'Assistant Professor at an engineering college',
    about: 'Teaches at an engineering college and is pursuing PhD research in IoT.',
    icon: 'users',
  },
];
