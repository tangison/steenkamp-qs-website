import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Quantity Surveying — End-to-end cost management',
  description:
    'End-to-end cost management that protects your investment from first estimate to final account. Cost feasibility, bills of quantities, tender evaluation, progress valuation and final account agreement.',
  openGraph: {
    title: 'Quantity Surveying — Steenkamp Quantity Surveyors',
    description:
      'End-to-end cost management that protects your investment from first estimate to final account.',
    url: 'https://steenkampqs.com/services/quantity-surveying',
    type: 'website',
  },
};

export default function QuantitySurveyingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
