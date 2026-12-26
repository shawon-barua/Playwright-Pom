// @ts-check
/**
 * Layer 2 — Synthetic Route State-Transition Dataset.
 */

const DEEP_LINK_ROUTES = [
  {
    id: 'ST-NAV-01',
    description: 'Direct route to Timeline',
    route: 'timeline',
    expectedHeading: 'My Timeline',
  },
  {
    id: 'ST-NAV-02',
    description: 'Direct route to My Page',
    route: 'mypage',
    expectedHeading: 'My Page',
  },
  {
    id: 'ST-NAV-03',
    description: 'Direct route to Personal Information',
    route: 'personal-info',
    expectedHeading: 'My Personal Info',
  },
  {
    id: 'ST-NAV-04',
    description: 'Direct route to Shipping Addresses',
    route: 'shipping-address',
    expectedHeading: 'Addresses',
  },
  {
    id: 'ST-NAV-05',
    description: 'Direct route to Add Shipping Address',
    route: 'add-address',
    expectedHeading: 'Add Details',
  },
  {
    id: 'ST-NAV-06',
    description: 'Unknown route falls back to Timeline',
    route: 'non-existent-route',
    expectedHeading: 'My Timeline',
  },
];

module.exports = { DEEP_LINK_ROUTES };
