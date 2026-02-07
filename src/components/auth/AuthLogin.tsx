import React from 'react';

interface AuthLoginProps {
  text: string;
  icon?: string;
}

export const AuthLogin = ({
  text,
  icon,
  ...props
}: AuthLoginProps) => {


  return (
    <div className="flex min-h-screen flex-col justify-center bg-gray-100 sm:py-12">
      <div className="xs:p-0 mx-auto p-10 md:w-full md:max-w-md">
        <h1 className="mb-5 text-center text-2xl font-bold">Your Logo</h1>
        <div className="w-full rounded-sm bg-white shadow">
          <div className="px-5 py-7">
            <label className="block pb-1 text-sm font-semibold text-gray-600">E-mail</label>
            <input type="text" className="mb-5 mt-1 w-full rounded-sm border px-3 py-2 text-sm" />
            <label className="block pb-1 text-sm font-semibold text-gray-600">Password</label>
            <input type="text" className="mb-5 mt-1 w-full rounded-sm border px-3 py-2 text-sm" />
            <button type="button" className="inline-block w-full rounded-sm bg-blue-500 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-blue-600 hover:shadow-md focus:bg-blue-700 focus:shadow-sm focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50">
              <span className="mr-2 inline-block">Login</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="inline-block h-4 w-4">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>

          <div className="text-center overflow-hidden before:h-[1px] after:h-[1px] after:bg-gray-300 
                after:inline-block after:relative after:align-middle after:w-1/4 text-gray-300
                before:bg-gray-300 before:inline-block before:relative before:align-middle 
                before:w-1/4 before:right-2 after:left-2 p-4">or
          </div>

          <div className="p-5">
            <div className="grid grid-cols-1 gap-1">
              <button type="button" className="inline-block w-full rounded-sm border border-gray-200 py-2.5 text-center text-sm font-normal text-gray-500 shadow-sm transition duration-200 hover:shadow-sm">                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="inline-block h-4 w-4 align-text-bottom">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg> Google</button>
              <button type="button" className="inline-block w-full rounded-sm border border-gray-200 py-2.5 text-center text-sm font-normal text-gray-500 shadow-sm transition duration-200 hover:shadow-sm">Github</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// < !-- < div className = "relative flex py-5 items-center" >
//   <div className="flex-grow border-t border-gray-400"></div>
//   <span className="flex-shrink mx-4 text-gray-400">or</span>
//   <div className="flex-grow border-t border-gray-400"></div>
// </div > -->