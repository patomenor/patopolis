import React from 'react';

import { buttonClassName, type ButtonVariant } from '../form/Button';
import { cx, type Color } from '../types';

/** Link de ação exibido como botão. */
export type BannerAction = {
  label: React.ReactNode;
  href: string;
  color?: Color;
  variant?: ButtonVariant;
  /** Ícone exibido depois do texto. */
  icon?: React.ReactNode;
};

/** Fundo do banner. */
export type BannerTone = 'base' | 'muted' | 'neutral' | 'primary' | 'gradient';

export const TONES: Record<BannerTone, string> = {
  base: 'bg-base-100 text-base-content',
  muted: 'bg-base-200 text-base-content',
  neutral: 'bg-neutral text-neutral-content',
  primary: 'bg-primary text-primary-content',
  gradient: 'bg-gradient-to-b from-primary/15 to-base-100 text-base-content',
};

/** Em fundos escuros/coloridos, ações sem cor usam contorno para manter contraste. */
const isSolidTone = (tone: BannerTone) => tone === 'neutral' || tone === 'primary';

export const BannerActions = ({
  actions,
  tone,
  className,
}: {
  actions?: Array<BannerAction>;
  tone: BannerTone;
  className?: string;
}) => {
  if (!actions?.length) return null;

  return (
    <div className={cx('flex flex-wrap gap-3', className)}>
      {actions.map((action, index) => {
        const color = action.color ?? (index === 0 && !isSolidTone(tone) ? 'primary' : undefined);
        const variant = action.variant ?? (index === 0 ? 'solid' : isSolidTone(tone) ? 'outline' : 'ghost');
        return (
          <a
            key={action.href + index}
            href={action.href}
            className={cx(
              buttonClassName({ color, variant }),
              // contorno/ghost sem cor em fundo colorido: herda a cor do texto do banner
              !color && variant !== 'solid' && isSolidTone(tone) && 'border-current text-current hover:bg-current/10',
            )}
          >
            {action.label}
            {action.icon}
          </a>
        );
      })}
    </div>
  );
};

/** Pílula de anúncio acima do título. */
export const BannerEyebrow = ({ badge, text }: { badge?: string; text?: string }) => {
  if (!badge && !text) return null;

  return (
    <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-base-content/5 py-1 pl-1 pr-4 text-sm">
      {badge && <span className="badge badge-primary">{badge}</span>}
      {text}
    </p>
  );
};
