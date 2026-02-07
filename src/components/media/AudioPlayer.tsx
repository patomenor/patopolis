import React from 'react';

import Plyr from "plyr-react"
import "plyr-react/plyr.css"

// const plyrProps = {
//   source: undefined, // https://github.com/sampotts/plyr#the-source-setter
//   options: undefined, // https://github.com/sampotts/plyr#options
//   // Direct props for inner video tag (mdn.io/video)
// }

const plyrProps = {
  type: "video",      // @ts-ignore
  sources: [
    {
      src: "265284284",
      provider: "vimeo"
    }
  ],
}

export const AudioPlayer = () => {

  return (
    <Plyr
      source={{
        type: "video",
        // @ts-ignore
        sources: [{ src: "265284284", provider: "vimeo" }],
      }}
    />
  );
};
