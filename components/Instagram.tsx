import React from "react";

interface InstagramProps {
  className?: string;
}

export const Instagram: React.FC<InstagramProps> = ({ className = "" }) => {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9.80016 22.6603H15.9202C21.0202 22.6603 23.0602 20.6203 23.0602 15.5203V9.40025C23.0602 4.30025 21.0202 2.26025 15.9202 2.26025H9.80016C4.70016 2.26025 2.66016 4.30025 2.66016 9.40025V15.5203C2.66016 20.6203 4.70016 22.6603 9.80016 22.6603Z"
        stroke="#F16214"
        strokeWidth="1.53"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.86 16.0301C14.8317 16.0301 16.43 14.4318 16.43 12.4601C16.43 10.4885 14.8317 8.89014 12.86 8.89014C10.8884 8.89014 9.29004 10.4885 9.29004 12.4601C9.29004 14.4318 10.8884 16.0301 12.86 16.0301Z"
        stroke="#F16214"
        strokeWidth="1.53"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.6088 7.3601H18.6206"
        stroke="#F16214"
        strokeWidth="2.04"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
