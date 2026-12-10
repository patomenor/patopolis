import React from 'react';

type Colours = 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose';
type Radius = 'rounded-none' | 'rounded-sm' | 'rounded' | 'rounded-md' | 'rounded-lg' | 'rounded-full';
type Weights = '50' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | '950';

export interface MarkerProps {
  text: string;
  icon?: React.ReactNode;
  radius?: Radius;
  colorWeight?: Weights;
  colorName?: Colours;
  backgroundColorWeight?: Weights;
  backgroundColorName?: Colours;
}

export const Marker = ({
  text,
  icon,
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
  const renderIcon = icon ? <span className={classNamesIcon}>{icon}</span> : null;

  return (
    <div className={classNamesContainer}>
      {renderIcon}
      {text}
    </div>
  );
};
