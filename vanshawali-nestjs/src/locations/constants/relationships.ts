export const RELATIONSHIP_OPTIONS = [
  {
    group: 'Self',
    options: [
      {
        label: 'Self',
        value: 'SELF',
        generation: 0,
      },
    ],
  },
  {
    group: 'Parents',
    options: [
      {
        label: 'Father',
        value: 'FATHER',
        generation: 1,
      },
      {
        label: 'Mother',
        value: 'MOTHER',
        generation: 1,
      },
    ],
  },
  {
    group: 'Grandparents',
    options: [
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
    ],
  },
  {
    group: 'Siblings',
    options: [
      {
        label: 'Brother',
        value: 'BROTHER',
        generation: 0,
      },
      {
        label: 'Sister',
        value: 'SISTER',
        generation: 0,
      },
    ],
  },
  {
    group: 'Marriage',
    options: [
      {
        label: 'Husband',
        value: 'HUSBAND',
        generation: 0,
      },
      {
        label: 'Wife',
        value: 'WIFE',
        generation: 0,
      },
    ],
  },
  {
    group: 'Children',
    options: [
      {
        label: 'Son',
        value: 'SON',
        generation: -1,
      },
      {
        label: 'Daughter',
        value: 'DAUGHTER',
        generation: -1,
      },
    ],
  },
];
