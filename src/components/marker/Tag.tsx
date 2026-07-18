import React from 'react';
import { FaHashtag } from 'react-icons/fa';

import { Marker } from './Marker';


interface TagProps {
  text: string;
}

export const Tag = ({
  text,
  ...props
}: TagProps) => {

  return (
    <Marker icon={<FaHashtag />} text={text} />
  );
};
