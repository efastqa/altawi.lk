/**
 * Security Rule Verification Harness for AL Tawi Travels (Dirty Dozen Suite)
 * Run against Firebase Firestore Emulator with @firebase/rules-unit-testing when testing locally.
 */
export const DIRTY_DOZEN_CASES = [
  {
    id: 1,
    name: 'Unauthenticated client creates a vacancy',
    path: '/vacancies/vac_1',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Non-admin user creates a vacancy',
    path: '/vacancies/vac_2',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Unverified admin email spoof reads inquiries',
    path: '/inquiries/inq_1',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Shadow field injected on vacancy create',
    path: '/vacancies/vac_3',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Author UID spoofed on ticket offer create',
    path: '/offers/off_1',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Forged createdAt timestamp on inquiry create',
    path: '/inquiries/inq_2',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'State shortcutting status != new on inquiry create',
    path: '/inquiries/inq_3',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Invalid document ID on inquiry create',
    path: '/inquiries/bad$id',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Non-admin user lists inquiries (PII leak)',
    path: '/inquiries',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Non-admin user updates inquiry status',
    path: '/inquiries/inq_1',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Admin mutates immutable createdAt on vacancy update',
    path: '/vacancies/vac_1',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Regular user self-assigns admin role in /admins',
    path: '/admins/user_1',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
] as const;
