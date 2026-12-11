import React, { useState } from 'react';
import type { IconType } from 'react-icons';
import { BiInfinite, BiLogoPostgresql } from 'react-icons/bi';
import { DiCssTricks, DiDebian, DiGo, DiHeroku } from 'react-icons/di';
import {
  FaAws,
  FaCloudflare,
  FaDocker,
  FaFly,
  FaGitAlt,
  FaGithub,
  FaGitlab,
  FaLinux,
  FaPython,
  FaUbuntu,
} from 'react-icons/fa';
import {
  SiAnsible,
  SiBitwarden,
  SiCircleci,
  SiDeno,
  SiGithubactions,
  SiHelm,
  SiKubernetes,
  SiOpentofu,
  SiSqlite,
  SiVault,
} from 'react-icons/si';
import { TbBrandTerraform } from 'react-icons/tb';

import { TEXT } from '../layout-tokens';
import { Section } from '../section/Section';
import { cx } from '../types';

/** Ícones disponíveis para as tecnologias (nome do componente do react-icons). */
export const TECH_ICONS = {
  FaUbuntu,
  FaCloudflare,
  FaLinux,
  FaAws,
  FaPython,
  FaGitAlt,
  FaDocker,
  FaGithub,
  FaGitlab,
  FaFly,
  DiGo,
  DiHeroku,
  DiDebian,
  DiCssTricks,
  SiGithubactions,
  SiKubernetes,
  SiCircleci,
  SiAnsible,
  SiHelm,
  SiSqlite,
  SiBitwarden,
  SiVault,
  SiOpentofu,
  SiDeno,
  TbBrandTerraform,
  BiLogoPostgresql,
  BiInfinite,
} satisfies Record<string, IconType>;

export type TechIconKey = keyof typeof TECH_ICONS;

export type Tech = {
  name: string;
  /** Id da categoria. */
  cat: string;
  iconKey: TechIconKey | string;
};

export type TechCategory = {
  id: string;
  label: string;
};

export interface TechGridProps {
  techs: Array<Tech>;
  categories: Array<TechCategory>;
}

/**
 * Grade de tecnologias com filtro por categoria.
 * É interativa: em Astro, use com `client:visible`.
 */
export const TechGrid = ({ techs, categories }: TechGridProps) => {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            aria-pressed={active === category.id}
            onClick={() => setActive((current) => (current === category.id ? null : category.id))}
            className={cx('btn btn-sm font-medium', active === category.id ? 'btn-primary' : 'btn-ghost bg-base-200')}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 sm:grid-cols-4">
        {techs.map((tech) => {
          const TechIcon = TECH_ICONS[tech.iconKey as TechIconKey];
          return (
            <div
              key={tech.name}
              className={cx(
                'flex flex-col items-center justify-center gap-2 rounded-box border border-base-300 bg-base-100 px-3 py-5',
                'transition-opacity duration-200',
                active !== null && tech.cat !== active ? 'opacity-20' : 'opacity-100',
              )}
            >
              {TechIcon && <TechIcon size={32} />}
              <span className="text-center text-xs font-medium text-base-content/60">{tech.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export interface TechSectionProps extends TechGridProps {
  title: React.ReactNode;
  text?: React.ReactNode;
}

/** Seção com texto à esquerda e a grade de tecnologias à direita. Use com `client:visible`. */
export const TechSection = ({ title, text, techs, categories }: TechSectionProps) => (
  <Section>
    <div className="flex flex-col gap-16 lg:flex-row">
      <div className="flex flex-col justify-center gap-4 lg:w-1/2">
        <h2 className={TEXT.heading}>{title}</h2>
        {text && <p className={cx('text-lg leading-relaxed', TEXT.muted)}>{text}</p>}
      </div>
      <div className="lg:w-1/2">
        <TechGrid techs={techs} categories={categories} />
      </div>
    </div>
  </Section>
);
