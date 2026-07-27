import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Project Management — Structured coordination and oversight',
  description:
    'Structured coordination that keeps projects on time, on scope and accountable. Project planning, contract administration, progress monitoring and stakeholder communication from Windhoek, Namibia.',
  openGraph: {
    title: 'Project Management — Steenkamp Quantity Surveyors',
    description: 'Structured coordination that keeps projects on time, on scope and accountable.',
    url: 'https://steenkampqs.com/services/project-management',
    type: 'website',
  },
};

export default function ProjectManagementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
