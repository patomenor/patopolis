import React from 'react';
import { FaGraduationCap } from 'react-icons/fa';

export type FeatureItem = {
  title: string;
  description: string;
  icon?: React.ReactNode;
};

export interface FeatureGridProps {
  /** Imagem ao lado do título. */
  img?: string;
  title: string;
  description: string;
  items: Array<FeatureItem>;
}

/**
 * Grade de funcionalidades com título, descrição e lista de itens.
 */
export const FeatureGrid = ({ img, title, description, items }: FeatureGridProps) => (
  <section className="bg-neutral text-neutral-content">
    <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
          <p className="mt-4 opacity-80">{description}</p>
        </div>
        {img && (
          <div className="text-center">
            <img className="inline-block rounded-box" src={img} alt="" />
          </div>
        )}
      </div>
      <div className="mt-8 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-2 md:gap-12 lg:grid-cols-3">
        {items.map((item, index) => (
          <div key={index} className="flex items-start gap-4">
            <span className="shrink-0 rounded-box bg-base-content/10 p-4 text-xl">
              {item.icon ?? <FaGraduationCap />}
            </span>
            <div>
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="mt-1 text-sm opacity-80">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
