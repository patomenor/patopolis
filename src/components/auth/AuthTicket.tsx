import React from 'react';



export interface AuthTicketProps {
  text: string;
}

export const AuthTicket = ({
  text,
}: AuthTicketProps) => {

  return (
    <div className="flex min-h-screen flex-col justify-center bg-gray-100 sm:py-12">
      <div className="xs:p-0 mx-auto p-10 md:w-full md:max-w-md">
        <h1 className="mb-5 text-center text-2xl font-bold">{text}</h1>
        <div className="w-full rounded-sm bg-white shadow">
          <div className="px-5 py-7">
            <label htmlFor="ticket-id" className="block pb-1 text-sm font-semibold text-gray-600">ID</label>
            <input id="ticket-id" type="text" className="mb-5 mt-1 w-full rounded-sm border px-3 py-2 text-sm" />
            <label htmlFor="ticket-number" className="block pb-1 text-sm font-semibold text-gray-600">Ticket number</label>
            <input id="ticket-number" type="text" className="mb-5 mt-1 w-full rounded-sm border px-3 py-2 text-sm" />
            <button type="button" className="inline-block w-full rounded-sm bg-blue-500 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-blue-600 hover:shadow-md focus:bg-blue-700 focus:shadow-sm focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50">
              <span className="mr-2 inline-block">Find</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="inline-block h-4 w-4">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
