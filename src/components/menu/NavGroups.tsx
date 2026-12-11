import React from 'react';

export type NavGroup = {
  label: string;
  links: Array<{ label: string; href: string; id?: string }>;
};

export interface NavGroupsProps {
  title: string;
  groups: Array<NavGroup>;
  /** `id` ou `href` da página atual. */
  current?: string;
  /** Mostra o campo de filtro (marca itens com `data-nav-item`/`data-nav-group` para um script filtrar). */
  filter?: boolean;
  filterPlaceholder?: string;
  /** `id` do campo de filtro. */
  filterId?: string;
  open?: boolean;
}

/**
 * Menu sanfonado com páginas agrupadas (ex.: wiki).
 * O filtro só marca os elementos; o script de filtragem fica no projeto.
 */
export const NavGroups = ({
  title,
  groups,
  current,
  filter = true,
  filterPlaceholder = 'Filtrar…',
  filterId = 'nav-filter',
  open = false,
}: NavGroupsProps) => (
  <details open={open} className="collapse collapse-plus mb-8 rounded-box border border-base-300">
    <summary className="collapse-title px-4 py-2 font-medium">{title}</summary>
    <div className="collapse-content px-4 text-sm">
      {filter && (
        <input type="search" id={filterId} placeholder={filterPlaceholder} aria-label={filterPlaceholder} className="input input-sm mt-2 w-full" />
      )}
      {groups.map((group) => (
        <section key={group.label} data-nav-group>
          <h4 className="mb-1 mt-4 text-xs font-medium text-base-content/60">{group.label}</h4>
          <ul className="menu w-full p-0">
            {group.links.map((link) => {
              const active = current !== undefined && (current === link.id || current === link.href);
              return (
                <li key={link.href} data-nav-item>
                  <a href={link.href} aria-current={active ? 'page' : undefined} className={active ? 'menu-active' : undefined}>
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  </details>
);
