import React from 'react';
import { FaHashtag } from 'react-icons/fa';

import { Marker, type MarkerProps } from './Marker';

export type TagProps = Omit<MarkerProps, 'icon'>;

/**
 * `Marker` com ícone de hashtag.
 */
export const Tag = (props: TagProps) => <Marker icon={<FaHashtag />} variant="soft" {...props} />;
