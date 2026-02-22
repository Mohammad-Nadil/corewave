import React from "react";

const Button = ({ children, text, className }) => {
  return (
    <button
      className={`text-white font-semibold font-lato capitalize py-3.5 px-6 rounded-md  bg-primary hover:bg-primary-hover active:bg-primary-active duration-300 ${className}`}
    >
      {children || text}
    </button>
  );
};

export default Button;
