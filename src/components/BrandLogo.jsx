import React from 'react';

export default function BrandLogo({ size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="aibGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#aibGrad)" />
      <path
        d="M20 9C14.477 9 10 13.029 10 18C10 20.628 11.246 22.992 13.237 24.64L12.5 29.5L17.168 26.912C18.075 27.133 19.024 27.25 20 27.25C25.523 27.25 30 23.221 30 18.25C30 13.279 25.523 9 20 9Z"
        fill="white"
        fillOpacity="0.95"
      />
      <path
        d="M17.2 15.5L20 13.5L22.8 15.5M17.2 20.5L20 22.5L22.8 20.5"
        stroke="#6D28D9"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="18" r="1.7" fill="#10244D" />
    </svg>
  );
}
