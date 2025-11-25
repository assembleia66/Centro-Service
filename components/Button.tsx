import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'orange' | 'white' | 'outline' | 'blue';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'orange', children, className = '', ...props }) => {
  const baseStyles = "inline-block px-8 py-3 rounded-full font-semibold text-sm cursor-pointer transition-all duration-300 ease-in-out transform hover:-translate-y-1 hover:shadow-lg";
  
  const variants = {
    orange: "bg-brand-orange text-white hover:bg-brand-darkOrange border border-transparent",
    white: "bg-white text-gray-800 hover:bg-gray-100 border border-transparent",
    outline: "bg-transparent border-2 border-white text-white hover:bg-white hover:text-brand-blue",
    blue: "bg-brand-lightBlue text-white hover:bg-sky-700 border border-transparent"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};