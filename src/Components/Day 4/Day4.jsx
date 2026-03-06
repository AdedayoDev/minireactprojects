import { useState } from "react";

export const Day4 = () => {
  const [subscribe, setSubcribe] = useState("");
  const [user, setUser] = useState({
    name: "",
    email: "",
    message: "",
    checkbox: false,
    gender: "",
  });
  const [errmsg, setErrmsg] = useState({});

  const [displayUser, setDisplayUser] = useState({
    name: "",
    email: "",
    message: "",
    checkbox: false,
    gender: "",
  });

  const formValidation = (name, value) => {
    let errors = "";
    switch (name) {
      case "name":
        if (!value.trim()) {
          errors = "Name is required";
        }
        break;
      case "message":
        if (!value.trim()) {
          errors = "message can't be empty";
        }
        break;
      case "email":
        if (!value.trim()) {
          errors = "email is required";
        } else {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(value)) {
            errors = "please enter a valid email";
          }
        }
        break;
      case "checkbox":
        if (!value) {
          errors = "you need to check for terms and condition";
        }
        break;
      case "gender":
        if (!value) {
          errors = "please check your gender";
        }
        break;
      default:
        break;
    }
    return errors;
  };

  const submitValidation = () => {
    const validate = {};

    if (!user.name.trim()) {
      validate.name = "Accurate name is required";
    }

    if (!user.email.trim()) {
      validate.email = "please enter your email";
    }

    if (!user.message.trim()) {
      validate.message = "You need to type in your message";
    }

    if (!user.checkbox) {
      validate.checkbox = "kinldy accept the terms and condition";
    }

    if (!user.gender) {
      validate.gender = "kindly choose your gender";
    }

    return validate;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const submitValidate = submitValidation();
    setErrmsg(submitValidate);
    if (Object.keys(submitValidate).length > 0) {
      return;
    }
    setErrmsg({});
    setDisplayUser(user);
    setUser({
      name: "",
      email: "",
      message: "",
      checkbox: false,
      gender: "",
    });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;

    setUser((prev) => ({
      ...prev,
      [name]: fieldValue,
    }));

    const error = formValidation(name, fieldValue);
    setErrmsg((prev) => {
      const updated = { ...prev };
      if (error) {
        updated[name] = error;
      } else {
        delete updated[name];
      }
      return updated;
    });
  };

  const handleSubmit2 = (e) => {
    e.preventDefault();
    console.log(subscribe);
  };
  return (
    <div className='bg-linear-to-br from-blue-50 to-blue-100 min-h-screen px-4 py-10'>
      <div className='max-w-4xl mx-auto'>
        <form
          onSubmit={handleSubmit}
          className='bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8'
        >
          {" "}
          {/* Form with border and padding */}
          <label
            htmlFor='name'
            className='block font-semibold mb-1 text-slate-900'
          >
            Name:
          </label>
          <input
            type='text'
            id='name'
            name='name'
            value={user.name}
            onChange={handleChange}
            className={`w-full px-3 py-2.5 rounded-lg border bg-blue-50 transition-all focus:outline-none focus:shadow-lg mb-3 ${
              errmsg.name
                ? "border-red-500 focus:border-red-500"
                : "border-blue-200 focus:border-blue-500"
            }`}
          />
          {errmsg.name && (
            <p className='text-red-500 text-sm mb-3'>{errmsg.name}</p>
          )}
          {/* Text input for name */}
          <label
            htmlFor='email'
            className='block font-semibold mb-1 text-slate-900'
          >
            Email:
          </label>{" "}
          {/* Label for email input */}
          <input
            type='email'
            id='email'
            name='email'
            value={user.email}
            onChange={handleChange}
            className={`w-full px-3 py-2.5 rounded-lg border bg-blue-50 transition-all focus:outline-none focus:shadow-lg mb-3 ${
              errmsg.email
                ? "border-red-500 focus:border-red-500"
                : "border-blue-200 focus:border-blue-500"
            }`}
          />
          {errmsg.email && (
            <p className='text-red-500 text-sm mb-3'>{errmsg.email}</p>
          )}
          {/* Email input */}
          <label
            htmlFor='message'
            className='block font-semibold mb-1 text-slate-900'
          >
            Message:
          </label>
          <textarea
            id='message'
            name='message'
            value={user.message}
            onChange={handleChange}
            className={`w-full px-3 py-2.5 rounded-lg border bg-blue-50 transition-all focus:outline-none focus:shadow-lg mb-3 ${
              errmsg.message
                ? "border-red-500 focus:border-red-500"
                : "border-blue-200 focus:border-blue-500"
            }`}
          ></textarea>
          {errmsg.message && (
            <p className='text-red-500 text-sm mb-3'>{errmsg.message}</p>
          )}
          {/* Textarea for message */}
          <label
            htmlFor='checkbox'
            className='block font-semibold mb-2 text-slate-900'
          >
            Agree to terms:
          </label>
          <input
            type='checkbox'
            id='checkbox'
            name='checkbox'
            checked={user.checkbox}
            onChange={handleChange}
            className={`w-4 h-4 ml-2 align-middle ${
              errmsg.checkbox ? "accent-red-500" : "accent-blue-500"
            }`}
          />
          {errmsg.checkbox && (
            <p className='text-red-500 text-sm mb-3'>{errmsg.checkbox}</p>
          )}
          <fieldset
            className={`mt-4 border-2 p-3 rounded-lg ${
              errmsg.gender ? "border-red-500" : "border-blue-200"
            }`}
          >
            <legend className='font-semibold mb-2 text-slate-900'>
              Gender
            </legend>
            <label className='mr-4 font-medium text-gray-700'>
              <input
                type='radio'
                name='gender'
                value='male'
                checked={user.gender === "male"}
                onChange={handleChange}
                className='mr-1'
              />
              Male
            </label>
            <label className='font-medium text-gray-700'>
              <input
                type='radio'
                name='gender'
                value='female'
                checked={user.gender === "female"}
                onChange={handleChange}
                className='mr-1'
              />
              Female
            </label>
          </fieldset>
          <button
            type='submit'
            className='mt-6 bg-linear-to-r from-indigo-600 to-cyan-500 px-6 py-2.5 rounded-lg text-white font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all'
          >
            Submit
          </button>
        </form>

        {/* Details of the submitted details */}
        <div className='mt-8 text-center'>
          <h1 className='text-2xl font-bold text-slate-900 mb-2'>
            {displayUser.name}
          </h1>
          <p className='text-gray-500 mb-2'>{displayUser.email}</p>
          <p className='text-slate-700 mb-2'>{displayUser.message}</p>
          <p className='text-slate-700 mb-2'>
            {displayUser.checkbox ? "Agreed to terms" : "Kindly agree to terms"}
          </p>
          <p className='text-slate-700'>Gender: {displayUser.gender}</p>
        </div>

        <div className='mt-8'>
          {/* handle single form */}

          <form
            onSubmit={handleSubmit2}
            className='bg-white p-6 rounded-xl shadow-sm border border-slate-200'
          >
            <div className='flex gap-2'>
              <input
                type='email'
                value={subscribe}
                onChange={(e) => setSubcribe(e.target.value)}
                className='flex-1 px-3 py-2.5 rounded-lg border border-blue-200 bg-blue-50'
              />
              <button
                type='submit'
                className='bg-slate-900 text-white rounded-lg px-4 py-2 border-0 font-semibold hover:bg-slate-800'
              >
                Subscribe
              </button>

              {/* display name */}
              {subscribe && (
                <h1 className='w-full text-center mt-4 text-slate-900 font-semibold'>
                  {subscribe}
                </h1>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
