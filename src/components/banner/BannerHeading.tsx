import React from 'react';

import { Section } from '../section/Section';
import { SectionHeader } from '../section/SectionHeader';

export interface BannerHeadingProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
}

/** Topo de página interna: título grande centralizado e subtítulo. */
export const BannerHeading = ({ title, subtitle }: BannerHeadingProps) => (
  <Section>
    <SectionHeader as="h1" align="center" title={title} subtitle={subtitle} />
  </Section>
);
