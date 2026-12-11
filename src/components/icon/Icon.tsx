import React from 'react';
import type { IconType } from 'react-icons';

import { GiPlasticDuck } from 'react-icons/gi';
import {
  FaSun, FaMoon,
  FaGithub, FaInstagram, FaLinkedin, FaMastodon,
  FaWhatsapp, FaEnvelope, FaGlobeAmericas,
  FaCheckCircle, FaTools, FaExclamationCircle, FaTimesCircle, FaQuestionCircle,
  FaArrowUp, FaArrowLeft,
  FaRss,
} from 'react-icons/fa';
import { FiMonitor } from 'react-icons/fi';

const icons = {
  sun: FaSun,
  moon: FaMoon,
  monitor: FiMonitor,
  duck: GiPlasticDuck,
  github: FaGithub,
  instagram: FaInstagram,
  linkedin: FaLinkedin,
  mastodon: FaMastodon,
  whatsapp: FaWhatsapp,
  envelope: FaEnvelope,
  globe: FaGlobeAmericas,
  check: FaCheckCircle,
  tools: FaTools,
  exclamation: FaExclamationCircle,
  times: FaTimesCircle,
  question: FaQuestionCircle,
  'arrow-up': FaArrowUp,
  'arrow-left': FaArrowLeft,
  rss: FaRss,
} satisfies Record<string, IconType>;

export type IconName = keyof typeof icons;

export type IconProps = {
  name: IconName;
  className?: string;
  size?: number;
  [key: string]: any;
};

export function Icon({ name, className, size, ...rest }: IconProps) {
  const IconComponent: IconType | undefined = icons[name];
  if (!IconComponent) return null;
  return <IconComponent className={className} size={size} {...rest} />;
}
