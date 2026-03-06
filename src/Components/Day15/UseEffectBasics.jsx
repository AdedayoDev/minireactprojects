import { useEffect, useState } from "react";

export const UseEffectBasics = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `count is ${count}`
  }, [count]);

  return (
    <div className='min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4'>
      <div className='bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full border border-indigo-100'>
        <h1 className='text-3xl font-bold text-center text-indigo-900 mb-8'>
          useEffect Basics
        </h1>

        <div className='text-center mb-8'>
          <p className='text-6xl font-bold text-indigo-600 mb-4'>{count}</p>
          <p className='text-lg text-gray-600'>Current Count</p>
        </div>

        <div className='flex justify-center space-x-4 mb-8'>
          <button
            onClick={() => setCount(count + 1)}
            className='bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95'
          >
            Increment
          </button>
          <button
            onClick={() => setCount(count - 1)}
            className='bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95'
          >
            Decrement
          </button>
          <button
            onClick={() => setCount(0)}
            className='bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95'
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};
