import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services — End-to-end construction cost management and oversight',
  description:
    'Quantity Surveying, Project Management, Contractor Assistance and Dispute Resolution. Four connected services that support every stage of the construction lifecycle, from Windhoek, Namibia.',
  openGraph: {
    title: 'Services — Steenkamp Quantity Surveyors',
    description:
      'Four connected services that support every stage of the construction lifecycle.',
    url: 'https://steenkampqs.com/services',
    type: 'website',
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
