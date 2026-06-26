export const plans = [
  {
    name: 'Starter',
    description: 'For lean teams automating core data flows.',
    features: ['10 autonomous workflows', '1M processed rows', 'Basic governance', 'Email support'],
    cta: 'Start free',
  },
  {
    name: 'Growth',
    description: 'For scaling operators with multi-team automation.',
    features: ['Unlimited workflows', '25M processed rows', 'Advanced approvals', 'Priority support'],
    cta: 'Scale workflows',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    description: 'For regulated organizations running AI at depth.',
    features: ['Private agent clusters', 'Custom data residency', 'SAML and audit exports', 'Dedicated success team'],
    cta: 'Contact sales',
  },
];

export const pricingMatrix = {
  monthly: {
    INR: [999, 2499, 6999],
    USD: [19, 49, 149],
    EUR: [18, 45, 139],
  },
  annual: {
    INR: [999, 2499, 6999],
    USD: [19, 49, 149],
    EUR: [18, 45, 139],
  },
};

export const currencyMultiplier = {
  INR: 1,
  USD: 1.15,
  EUR: 1.05,
};

export const annualDiscount = 0.2;
