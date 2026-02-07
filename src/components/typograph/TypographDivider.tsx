import React from 'react';

export const TypographDivider = () => {

  return (
    <div className="text-center overflow-hidden before:h-[1px] after:h-[1px] after:bg-gray-300 
           after:inline-block after:relative after:align-middle after:w-1/4 text-gray-300
           before:bg-gray-300 before:inline-block before:relative before:align-middle 
           before:w-1/4 before:right-2 after:left-2 p-4">
      or
    </div>
  );
};

// https://preline.co/docs/dividers.html