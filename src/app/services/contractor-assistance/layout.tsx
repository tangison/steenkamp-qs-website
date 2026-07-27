import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contractor Assistance — Commercial and measurement support',
  description:
    'Commercial and measurement support that helps contractors deliver with confidence. Bid preparation, progress valuation, variation management and final account agreement from Windhoek, Namibia.',
  openGraph: {
    title: 'Contractor Assistance — Steenkamp Quantity Surveyors',
    description: 'Commercial and measurement support that helps contractors deliver with confidence.',
    url: 'https://steenkampqs.com/services/contractor-assistance',
    type: 'website',
  },
};

export default function ContractorAssistanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
