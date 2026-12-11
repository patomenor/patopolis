import React from 'react';

import { Html, type RichText } from '../section/Html';
import { Section } from '../section/Section';
import { SectionHeader } from '../section/SectionHeader';

export type Photo = {
  url: string;
  alt?: string;
  /** Crédito da foto (aceita HTML). */
  credit?: RichText;
  width?: number;
  height?: number;
};

export interface BannerPhotoProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  photo: Photo;
}

/** Topo da página com título grande, subtítulo e foto larga com crédito. */
export const BannerPhoto = ({ title, subtitle, photo }: BannerPhotoProps) => (
  <Section className="flex flex-col gap-16">
    <div className="max-w-2xl">
      <SectionHeader as="h1" title={title} subtitle={subtitle} />
    </div>
    <PhotoFigure photo={photo} className="h-auto w-full rounded-3xl" width={1280} height={640} />
  </Section>
);

/** Foto com legenda de crédito. */
export const PhotoFigure = ({
  photo,
  className,
  figureClassName,
  width,
  height,
}: {
  photo: Photo;
  className?: string;
  figureClassName?: string;
  width?: number;
  height?: number;
}) => (
  <figure className={figureClassName}>
    <img
      className={className}
      width={photo.width ?? width}
      height={photo.height ?? height}
      src={photo.url}
      alt={photo.alt ?? ''}
    />
    {photo.credit && (
      <figcaption className="mt-2 text-center text-sm text-base-content/70">
        <Html value={photo.credit} as="div" />
      </figcaption>
    )}
  </figure>
);
