import React from 'react';

import { PhotoFigure, type Photo } from '../banner/BannerPhoto';
import { TEXT } from '../layout-tokens';
import { Html, type RichText } from '../section/Html';
import { Section } from '../section/Section';

export type Stat = { name: string; value: string };

export interface MediaSplitProps {
  title: React.ReactNode;
  /** Texto (aceita HTML, ex.: vários `<p>`). */
  text: RichText;
  photo: Photo;
  /** Números de destaque abaixo do texto. */
  stats?: Array<Stat>;
}

/** Foto retrato à esquerda e texto à direita (missão, história). */
export const MediaSplit = ({ title, text, photo, stats }: MediaSplitProps) => (
  <Section>
    <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
      <PhotoFigure
        photo={photo}
        figureClassName="max-w-lg"
        className="mx-auto h-auto w-full max-w-xl rounded-3xl"
        width={576}
        height={864}
      />
      <div className="flex flex-col gap-10">
        <div className="space-y-8 sm:space-y-12">
          <h2 className={TEXT.heading}>{title}</h2>
          <Html value={text} as="div" className={`space-y-6 ${TEXT.body}`} />
        </div>
        {stats && stats.length > 0 && (
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {stats.map((stat) => (
              <div key={stat.name} className="rounded-box border border-base-300 p-6">
                <dt className="text-base">{stat.name}</dt>
                <dd className="text-3xl font-medium tracking-tight">{stat.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  </Section>
);
