// @ts-check
/**
 * Layer 2 — Synthetic Shipping Address Datasets.
 * Uses ISTQB EP (single invalid input per negative case) and BVA (min length step = 1 char).
 */

const VALID_ADDRESS_CASES = [
  {
    id: 'EP-ADDR-01',
    partition: 'Valid: standard synthetic shipping address',
    input: {
      firstName: 'Ada',
      lastName: 'Lovelace',
      address: '123 Analytical Engine Way, London',
    },
    expectedName: 'Ada Lovelace',
    expectedAddress: '123 Analytical Engine Way, London',
  },
  {
    id: 'BVA-ADDR-01',
    partition: 'Boundary: 1-character minimum trimmed values (step = 1 char)',
    input: {
      firstName: 'A',
      lastName: 'B',
      address: '1',
    },
    expectedName: 'A B',
    expectedAddress: '1',
  },
  {
    id: 'EP-ADDR-02',
    partition: 'Valid: leading and trailing whitespace trimmed on save',
    input: {
      firstName: '  Grace  ',
      lastName: '  Hopper  ',
      address: '  42 Compiler Ln, Arlington, VA  ',
    },
    expectedName: 'Grace Hopper',
    expectedAddress: '42 Compiler Ln, Arlington, VA',
  },
  {
    id: 'SEC-ADDR-01',
    partition: 'Security/EP: HTML-like characters render as literal text without XSS',
    input: {
      firstName: '<b>Alan</b>',
      lastName: 'Turing',
      address: '<img src=x onerror="window.__xss=true"> 10 Bletchley Park',
    },
    expectedName: '<b>Alan</b> Turing',
    expectedAddress: '<img src=x onerror="window.__xss=true"> 10 Bletchley Park',
  },
];

/**
 * Single-invalid-input EP cases: exactly ONE field is invalid while the other two remain valid,
 * preventing defect masking across validation rules (ISTQB CTFL 4.2.1).
 */
const INVALID_ADDRESS_CASES = [
  {
    id: 'EP-ADDR-INV-01',
    partition: 'Invalid: empty First Name (0 chars) with valid Last Name and Address',
    input: { firstName: '', lastName: 'Lovelace', address: '123 Engine Way' },
    expectedError: 'First Name is required.',
  },
  {
    id: 'EP-ADDR-INV-02',
    partition: 'Invalid: whitespace-only First Name with valid Last Name and Address',
    input: { firstName: '   ', lastName: 'Lovelace', address: '123 Engine Way' },
    expectedError: 'First Name is required.',
  },
  {
    id: 'EP-ADDR-INV-03',
    partition: 'Invalid: empty Last Name (0 chars) with valid First Name and Address',
    input: { firstName: 'Ada', lastName: '', address: '123 Engine Way' },
    expectedError: 'Last Name is required.',
  },
  {
    id: 'EP-ADDR-INV-04',
    partition: 'Invalid: whitespace-only Last Name with valid First Name and Address',
    input: { firstName: 'Ada', lastName: '   ', address: '123 Engine Way' },
    expectedError: 'Last Name is required.',
  },
  {
    id: 'EP-ADDR-INV-05',
    partition: 'Invalid: empty Address (0 chars) with valid First Name and Last Name',
    input: { firstName: 'Ada', lastName: 'Lovelace', address: '' },
    expectedError: 'Street & Address Details is required.',
  },
  {
    id: 'EP-ADDR-INV-06',
    partition: 'Invalid: whitespace-only Address with valid First Name and Last Name',
    input: { firstName: 'Ada', lastName: 'Lovelace', address: '   ' },
    expectedError: 'Street & Address Details is required.',
  },
];

module.exports = { VALID_ADDRESS_CASES, INVALID_ADDRESS_CASES };
