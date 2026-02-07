import React from 'react';

import { Marker } from './Marker';


interface TagProps {
  text: string;
}

export const Tag = ({
  text,
  ...props
}: TagProps) => {

  return (
    <Marker iconPrefix='fas' iconName='hashtag' text={text} />
  );
};
