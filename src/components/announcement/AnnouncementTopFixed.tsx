import React from 'react';


type Colours = 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose';
type Weights = '50' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | '950';


interface AnnouncementTopFixedProps {
  text: string;
  link: string;
  linkText: string;
  colorWeight?: Weights;
  colorName?: Colours;
  backgroundColorWeight?: Weights;
  backgroundColorName?: Colours;
}

export const AnnouncementTopFixed = ({
  text,
  link,
  linkText,
  colorWeight = '300',
  colorName = 'gray',
  backgroundColorWeight = '900',
  backgroundColorName = 'gray',
  ...props
}: AnnouncementTopFixedProps) => {

  const textColor = `text-${colorName}-${colorWeight}`;
  const bgColor = `bg-${backgroundColorName}-${backgroundColorWeight}`;
  const classNames = ['px-4', 'py-3', bgColor, textColor].join(' ');

  return (
    <div className={classNames}>
      <p className="text-center text-sm font-medium">
        {text}&nbsp;
        <a href="#" className="inline-block underline">Check out this new course!</a>
      </p>
    </div>
  );
};

// hyperui