import React, { useState } from 'react';
import type { IconType } from 'react-icons';
import {
  FiBarChart,
  FiChevronsRight,
  FiDollarSign,
  FiHome,
  FiMonitor,
  FiShoppingCart,
  FiTag,
  FiUsers,
} from 'react-icons/fi';

import { cx } from '../types';

export type SidebarItem = {
  title: string;
  icon: IconType;
  /** Contador exibido ao lado do item. */
  notifs?: number;
};

export interface SidebarCollapsableProps {
  /** Título exibido no topo quando aberta. */
  title?: string;
  /** Subtítulo exibido no topo quando aberta. */
  subtitle?: string;
  items?: Array<SidebarItem>;
  /** Começa aberta. */
  defaultOpen?: boolean;
  onSelect?: (title: string) => void;
}

const DEFAULT_ITEMS: Array<SidebarItem> = [
  { title: 'Dashboard', icon: FiHome },
  { title: 'Sales', icon: FiDollarSign, notifs: 3 },
  { title: 'View Site', icon: FiMonitor },
  { title: 'Products', icon: FiShoppingCart },
  { title: 'Tags', icon: FiTag },
  { title: 'Analytics', icon: FiBarChart },
  { title: 'Members', icon: FiUsers },
];

/**
 * Sidebar recolhível baseada no `menu` do daisyUI.
 */
export const SidebarCollapsable = ({
  title = 'Patopolis',
  subtitle = 'Pro Plan',
  items = DEFAULT_ITEMS,
  defaultOpen = false,
  onSelect,
}: SidebarCollapsableProps) => {
  const [open, setOpen] = useState(defaultOpen);
  const [selected, setSelected] = useState(items[0]?.title);

  return (
    <nav
      className={cx(
        'sticky top-0 flex h-screen shrink-0 flex-col border-r border-base-300 bg-base-100 transition-[width] duration-200',
        open ? 'w-56' : 'w-16',
      )}
    >
      <div className="flex items-center gap-2 border-b border-base-300 p-3">
        <div className="grid size-10 shrink-0 place-content-center rounded-box bg-primary font-bold text-primary-content">
          {title.charAt(0)}
        </div>
        {open && (
          <div className="overflow-hidden whitespace-nowrap">
            <span className="block text-xs font-semibold">{title}</span>
            <span className="block text-xs opacity-60">{subtitle}</span>
          </div>
        )}
      </div>

      <ul className="menu w-full flex-1 flex-nowrap gap-1 p-2">
        {items.map(({ title: itemTitle, icon: Icon, notifs }) => (
          <li key={itemTitle}>
            <button
              type="button"
              aria-label={itemTitle}
              className={cx('flex h-10 items-center', selected === itemTitle && 'menu-active', !open && 'tooltip tooltip-right')}
              data-tip={open ? undefined : itemTitle}
              onClick={() => {
                setSelected(itemTitle);
                onSelect?.(itemTitle);
              }}
            >
              <Icon className="size-5 shrink-0" />
              {open && <span className="flex-1 truncate text-left text-xs font-medium">{itemTitle}</span>}
              {open && notifs ? <span className="badge badge-primary badge-sm">{notifs}</span> : null}
            </button>
          </li>
        ))}
      </ul>

      <button
        type="button"
        aria-label={open ? 'Recolher' : 'Expandir'}
        aria-expanded={open}
        className="btn btn-ghost rounded-none border-t border-base-300"
        onClick={() => setOpen((v) => !v)}
      >
        <FiChevronsRight className={cx('size-5 transition-transform', open && 'rotate-180')} />
      </button>
    </nav>
  );
};
