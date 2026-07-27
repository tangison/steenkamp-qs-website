import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dispute Resolution — Independent guidance for claims and contracts',
  description:
    'Independent guidance for claims, contracts and amicable resolution. Contract review, claim assessment, dispute analysis, mediation support and expert reporting from Windhoek, Namibia.',
  openGraph: {
    title: 'Dispute Resolution — Steenkamp Quantity Surveyors',
    description: 'Independent guidance for claims, contracts and amicable resolution.',
    url: 'https://steenkampqs.com/services/dispute-resolution',
    type: 'website',
  },
};

export default function DisputeResolutionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
