import React from 'react';

import { Icon } from '../icon/Icon';


type Colours = 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose';
type Radius = 'rounded-none' | 'rounded-sm' | 'rounded' | 'rounded-md' | 'rounded-lg' | 'rounded-full';
type Weights = '50' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | '950';

interface MarkerProps {
  text: string;
  iconPrefix?: string;
  iconName?: string;
  iconSize?: string;
  radius?: Radius;
  colorWeight?: Weights;
  colorName?: Colours;
  backgroundColorWeight?: Weights;
  backgroundColorName?: Colours;
}

export const Marker = ({
  text,
  iconPrefix,
  iconName,
  iconSize,
  radius = 'rounded-sm',
  colorWeight = '100',
  colorName = 'gray',
  backgroundColorWeight = '400',
  backgroundColorName = 'gray',
  ...props
}: MarkerProps) => {

  const textColor = `text-${colorName}-${colorWeight}`;
  const bgColor = `bg-${backgroundColorName}-${backgroundColorWeight}`;
  const classNamesContainer = ['me-2', 'inline-flex', 'items-center', radius, 'px-2.5', 'py-0.5', 'text-xs', 'font-medium', bgColor, textColor].join(' ');
  const classNamesIcon = ['mr-1'].join(' ');
  const icon = (iconPrefix && iconName) ? <span className={classNamesIcon}><Icon prefix={iconPrefix} name={iconName} size='xs' /></span> : null;

  return (
    <div className={classNamesContainer}>
      {icon}
      {text}
    </div>
  );
};
