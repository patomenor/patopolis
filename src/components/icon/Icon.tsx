import React from 'react';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { IconName, IconPrefix, library, SizeProp } from '@fortawesome/fontawesome-svg-core';
import { far } from '@fortawesome/free-regular-svg-icons';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { fab } from '@fortawesome/free-brands-svg-icons';

// Need be added
library.add(far, fas, fab);

type IconProps = {
    prefix: IconPrefix;
    name: IconName;
    size: SizeProp;
}

export function Icon({
    prefix,
    name,
    size = 'md',
    ...props
}: IconProps) {

    return (
      <>
        <div>
          <FontAwesomeIcon icon={[prefix, name]} size={size} />
        </div>
      </>
    );
};
