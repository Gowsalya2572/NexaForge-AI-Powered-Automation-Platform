export const assetPath = (name) => `/assets/${name}.svg`;

export const navItems = [
  { label: 'Platform', href: '#features' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export const features = [
  {
    title: 'Autonomous Data Pipelines',
    icon: 'arrow-path',
    summary: 'Self-healing workflows detect schema drift, retry failures, and route exceptions before teams wake up.',
    metric: '92%',
    metricLabel: 'less manual triage',
  },
  {
    title: 'Decision Intelligence',
    icon: 'chart-pie',
    summary: 'AI models convert operational events into forecasted actions, approvals, and revenue-impact summaries.',
    metric: '4.8x',
    metricLabel: 'faster analysis cycles',
  },
  {
    title: 'Agentic Orchestration',
    icon: 'cog-8-tooth',
    summary: 'Coordinate secure AI agents across ingestion, enrichment, validation, notifications, and reporting.',
    metric: '37k',
    metricLabel: 'runs per hour',
  },
  {
    title: 'Growth Signals',
    icon: 'arrow-trending-up',
    summary: 'Surface expansion risk, churn predictors, and account anomalies directly in your operating cadence.',
    metric: '18%',
    metricLabel: 'pipeline lift',
  },
  {
    title: 'Knowledge Graph Links',
    icon: 'link',
    summary: 'Connect customer, product, finance, and warehouse context without brittle one-off integrations.',
    metric: '640+',
    metricLabel: 'native mappings',
  },
  {
    title: 'Searchable Audit Fabric',
    icon: 'search',
    summary: 'Every AI action stays searchable, explainable, permissioned, and exportable for enterprise review.',
    metric: '<90ms',
    metricLabel: 'audit lookup',
  },
];

export const companies = ['VantaCore', 'HelioGrid', 'Northstar Bank', 'Quantive Labs', 'Aster Cloud'];
