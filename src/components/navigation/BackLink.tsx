import React from 'react';

import { Icon } from '../icon/Icon';

export interface BackLinkProps {
  href: string;
  label?: string;
}

/**
 * Link de voltar com seta. A seta fica alinhada com o texto da página.
 */
export const BackLink = ({ href, label = 'Voltar' }: BackLinkProps) => (
  <a href={href} className="btn btn-ghost btn-sm -ml-3 gap-2">
    <Icon name="arrow-left" size={12} />
    {label}
  </a>
);
