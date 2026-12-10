import React from 'react';

import { BannerImageHorizontalCta } from '../../banner/BannerImageHorizontalCta';
import { FeatureGrid } from '../../feature/FeatureGrid';
import { PageShell } from '../PageShell';

const description =
  'Lorem ipsum dolor sit amet consectetur adipisicing elit. Error cumque tempore est ab possimus quisquam reiciendis.';

export const LandingPageServices = () => (
  <PageShell>
    <BannerImageHorizontalCta />
    <FeatureGrid
      title="Serviços"
      description="O que podemos fazer pelo seu projeto."
      items={[
        { title: 'Consultoria', description },
        { title: 'Desenvolvimento', description },
        { title: 'Infraestrutura', description },
      ]}
    />
  </PageShell>
);
