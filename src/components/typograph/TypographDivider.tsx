import React from 'react';

export interface TypographDividerProps {
  /** Texto exibido no meio da linha. Sem texto, renderiza só a linha. */
  text?: string;
}

export const TypographDivider = ({ text }: TypographDividerProps) => {
  if (!text) {
    return <hr className="my-4 border-gray-300" />;
  }

  return (
    <div className="text-center overflow-hidden before:h-[1px] after:h-[1px] after:bg-gray-300 
           after:inline-block after:relative after:align-middle after:w-1/4 text-gray-300
           before:bg-gray-300 before:inline-block before:relative before:align-middle 
           before:w-1/4 before:right-2 after:left-2 p-4">
      {text}
    </div>
  );
};

// https://preline.co/docs/dividers.html
