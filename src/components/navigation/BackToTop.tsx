import React from 'react';

import { Icon } from '../icon/Icon';
import { cx } from '../types';

export interface BackToTopProps {
  label?: string;
  /** Âncora de destino. Padrão: topo da página. */
  href?: string;
  id?: string;
  className?: string;
}

/** Link de volta ao topo. Funciona sem JavaScript (âncora). */
export const BackToTop = ({ label = 'Voltar ao topo', href = '#top', id = 'back-to-top', className }: BackToTopProps) => (
  <a id={id} href={href} className={cx('btn btn-outline btn-sm gap-2 font-normal', className)}>
    <Icon name="arrow-up" size={12} />
    {label}
  </a>
);
