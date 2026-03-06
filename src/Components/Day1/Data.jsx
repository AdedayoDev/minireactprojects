import { Children } from "react";

export const Data = ({ paragraph, links, body }) => {
  return (
    <>
      <div>
        <p>{paragraph}</p>
        <span>{links}</span>
        <div>
          <p>{body}</p>
        </div>
      </div>
    </>
  );
};

export const Card = ({
  title,
  description,
  buttons = [],
  backgroundColor,
  textColor,
  borderRadius,
}) => {
  return (
    <div>
      <h2 className='text-4xl font-bold text-center'>{title}</h2>
      <p className='text-gray-600 text-center'>{description}</p>
      <div>
        {buttons.map((btn, idx) => (
          <button
            key={idx}
            style={{
              backgroundColor,
              textColor,
              borderRadius,
            }}
            className='bg-blue-500  text-white px-4 py-2 rounded'
            onClick={btn.onClick}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export const Container = ({ children, ...props }) => {
  return <div {...props}>{children}</div>;
};
