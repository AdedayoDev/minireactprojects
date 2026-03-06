import { useState } from "react";

const MiniForm = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [displayUser, setDisplayUser] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setDisplayUser(user);
    setUser({});
    setUser({
      name: "",
      email: "",
      message: "",
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  return (
    <div className='min-h-screen bg-linear-to-br from-purple-50 to-indigo-100 px-4 py-10'>
      <div className='max-w-2xl mx-auto'>
        <h1 className='text-4xl font-bold text-center text-indigo-900 mb-8 animate-fade-in'>
          Complete Your Profile
        </h1>

        <form
          onSubmit={handleSubmit}
          className='bg-white rounded-2xl shadow-xl p-8 border border-indigo-100 animate-slide-up'
        >
          <div className='mb-6'>
            <label className='block text-sm font-semibold text-indigo-900 mb-2'>
              Full Name
            </label>
            <input  
              type='text'
              name='name'
              value={user.name}
              onChange={handleChange}
              placeholder='Enter your full name'
              className='w-full px-4 py-3 rounded-lg border-2 border-indigo-200 bg-indigo-50 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all duration-300 placeholder-indigo-400'
            />
          </div>

          <div className='mb-6'>
            <label className='block text-sm font-semibold text-indigo-900 mb-2'>
              Email Address
            </label>
            <input
              type='email'
              name='email'
              value={user.email}
              onChange={handleChange}
              placeholder='Enter your email address'
              className='w-full px-4 py-3 rounded-lg border-2 border-indigo-200 bg-indigo-50 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all duration-300 placeholder-indigo-400'
            />
          </div>

          <div className='mb-8'>
            <label className='block text-sm font-semibold text-indigo-900 mb-2'>
              Message
            </label>
            <textarea
              name='message'
              value={user.message}
              onChange={handleChange}
              placeholder='Enter your message here...'
              rows='5'
              className='w-full px-4 py-3 rounded-lg border-2 border-indigo-200 bg-indigo-50 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all duration-300 resize-none placeholder-indigo-400'
            ></textarea>
          </div>

          <button
            type='submit'
            className='w-full bg-linear-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:shadow-lg hover:from-indigo-700 hover:to-purple-700 active:scale-95 transition-all duration-300 transform hover:-translate-y-1'
          >
            Submit Form
          </button>
        </form>

        {displayUser.name && (
          <div className='mt-10 bg-white rounded-2xl shadow-xl p-8 border border-indigo-100 animate-slide-down'>
            <h2 className='text-2xl font-bold text-indigo-900 mb-6 border-b-2 border-indigo-200 pb-4'>
              User Details
            </h2>
            <div className='space-y-4'>
              <div className='flex items-center space-x-3'>
                <span className='text-indigo-600 font-semibold'>Name:</span>
                <span className='text-gray-700 text-lg'>
                  {displayUser.name}
                </span>
              </div>
              <div className='flex items-center space-x-3'>
                <span className='text-indigo-600 font-semibold'>Email:</span>
                <span className='text-gray-700 text-lg'>
                  {displayUser.email}
                </span>
              </div>
              <div className='flex items-start space-x-3'>
                <span className='text-indigo-600 font-semibold'>Message:</span>
                <span className='text-gray-700 text-lg bg-indigo-50 p-3 rounded-lg max-w-xs'>
                  {displayUser.message}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MiniForm;
