// @ts-check
/**
 * Layer 2 — Synthetic Search & Product Catalog Datasets.
 * Derived with ISTQB Equivalence Partitioning (EP) and Boundary Value Analysis (BVA).
 */

const CATALOG_ITEMS = [
  {
    id: 'CAT-01',
    name: 'Sony WH-1000XM5 Wireless Headphones',
    price: '$399.00',
    descSnippet: 'noise canceling wireless over-ear headphones',
  },
  {
    id: 'CAT-02',
    name: 'Google Pixel 9 Pro 256GB',
    price: '$999.00',
    descSnippet: 'Gemini AI built-in',
  },
  {
    id: 'CAT-03',
    name: 'Apple MacBook Pro 16" M3 Max',
    price: '$2,499.00',
    descSnippet: 'Liquid Retina XDR display',
  },
  {
    id: 'CAT-04',
    name: 'Apple Watch Ultra 2',
    price: '$799.00',
    descSnippet: 'Rugged titanium case',
  },
];

const SEARCH_EP_CASES = [
  {
    id: 'EP-SRCH-01',
    partition: 'Valid: exact product keyword matches single item',
    query: 'MacBook',
    expectedCount: 1,
    expectedTitles: ['Apple MacBook Pro 16" M3 Max'],
    expectEmptyState: false,
  },
  {
    id: 'EP-SRCH-02',
    partition: 'Valid: case-insensitive product match',
    query: 'macbook',
    expectedCount: 1,
    expectedTitles: ['Apple MacBook Pro 16" M3 Max'],
    expectEmptyState: false,
  },
  {
    id: 'EP-SRCH-03',
    partition: 'Valid: multi-match brand query returns multiple items',
    query: 'Apple',
    expectedCount: 2,
    expectedTitles: ['Apple MacBook Pro 16" M3 Max', 'Apple Watch Ultra 2'],
    expectEmptyState: false,
  },
  {
    id: 'EP-SRCH-04',
    partition: 'Valid: description-only keyword matches item',
    query: 'Gemini',
    expectedCount: 1,
    expectedTitles: ['Google Pixel 9 Pro 256GB'],
    expectEmptyState: false,
  },
  {
    id: 'EP-SRCH-05',
    partition: 'Valid: whitespace-padded query is trimmed before filtering',
    query: '  Pixel  ',
    expectedCount: 1,
    expectedTitles: ['Google Pixel 9 Pro 256GB'],
    expectEmptyState: false,
  },
  {
    id: 'BVA-SRCH-01',
    partition: 'Boundary: empty query (0 chars) displays all 4 catalog items',
    query: '',
    expectedCount: 4,
    expectedTitles: [
      'Sony WH-1000XM5 Wireless Headphones',
      'Google Pixel 9 Pro 256GB',
      'Apple MacBook Pro 16" M3 Max',
      'Apple Watch Ultra 2',
    ],
    expectEmptyState: false,
  },
  {
    id: 'EP-SRCH-INV-01',
    partition: 'Invalid/No-match: unknown query shows 0 items and empty state',
    query: 'NonExistentQuantumDevice999',
    expectedCount: 0,
    expectedTitles: [],
    expectEmptyState: true,
  },
];

module.exports = { CATALOG_ITEMS, SEARCH_EP_CASES };
