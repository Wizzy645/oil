import React from "react";

interface ArrowRightProps {
  className?: string;
}

export const ArrowRight: React.FC<ArrowRightProps> = ({ className = "" }) => {
  return (
    <svg
      className={className}
      width="25"
      height="25"
      viewBox="0 0 25 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15.6689 7.01904L21.8603 13.2104L15.6689 19.4018"
        stroke="black"
        strokeWidth="1.53"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.52002 13.2104H21.6866"
        stroke="black"
        strokeWidth="1.53"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
