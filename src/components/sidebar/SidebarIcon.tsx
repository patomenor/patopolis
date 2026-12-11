import React, { useState } from 'react';
import type { IconType } from 'react-icons';
import { SiCss, SiFramer, SiJavascript, SiReact, SiTailwindcss } from 'react-icons/si';

import { cx } from '../types';

export type SidebarIconItem = {
  label: string;
  icon: IconType;
};

export interface SidebarIconProps {
  items?: Array<SidebarIconItem>;
  onSelect?: (index: number) => void;
}

const DEFAULT_ITEMS: Array<SidebarIconItem> = [
  { label: 'Tailwind', icon: SiTailwindcss },
  { label: 'React', icon: SiReact },
  { label: 'JavaScript', icon: SiJavascript },
  { label: 'Framer', icon: SiFramer },
  { label: 'CSS', icon: SiCss },
];

/**
 * Sidebar só com ícones, baseada em `menu` e `tooltip` do daisyUI.
 */
export const SidebarIcon = ({ items = DEFAULT_ITEMS, onSelect }: SidebarIconProps) => {
  const [selected, setSelected] = useState(0);

  return (
    <nav className="h-screen w-fit bg-neutral p-2 text-neutral-content">
      <ul className="menu gap-2">
        {items.map(({ label, icon: Icon }, index) => (
          <li key={label}>
            <button
              type="button"
              aria-label={label}
              data-tip={label}
              className={cx('tooltip tooltip-right text-xl', selected === index && 'menu-active')}
              onClick={() => {
                setSelected(index);
                onSelect?.(index);
              }}
            >
              <Icon />
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};
