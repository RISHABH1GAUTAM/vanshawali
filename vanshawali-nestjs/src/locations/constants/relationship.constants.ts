export interface RelationshipOption {
  label: string;
  value: string;
  generation: number;
}

export const RELATIONSHIP_OPTIONS: RelationshipOption[] = [
  { label: 'Self', value: 'SELF', generation: 0 },

  { label: 'Father', value: 'FATHER', generation: 1 },
  { label: 'Mother', value: 'MOTHER', generation: 1 },

  {
    label: 'Paternal Grandfather',
    value: 'PATERNAL_GRANDFATHER',
    generation: 2,
  },
  {
    label: 'Paternal Grandmother',
    value: 'PATERNAL_GRANDMOTHER',
    generation: 2,
  },

  {
    label: 'Maternal Grandfather',
    value: 'MATERNAL_GRANDFATHER',
    generation: 2,
  },
  {
    label: 'Maternal Grandmother',
    value: 'MATERNAL_GRANDMOTHER',
    generation: 2,
  },

  { label: 'Brother', value: 'BROTHER', generation: 0 },
  { label: 'Sister', value: 'SISTER', generation: 0 },

  { label: 'Husband', value: 'HUSBAND', generation: 0 },
  { label: 'Wife', value: 'WIFE', generation: 0 },

  { label: 'Son', value: 'SON', generation: -1 },
  { label: 'Daughter', value: 'DAUGHTER', generation: -1 },

  { label: 'Grandson', value: 'GRANDSON', generation: -2 },
  { label: 'Granddaughter', value: 'GRANDDAUGHTER', generation: -2 },
];
