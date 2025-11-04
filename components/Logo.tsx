import * as React from "react";

export default function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Sahukar Group Logo"
    >
      <defs>
        <linearGradient id="silverGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#C0C0C0" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#9E9E9E" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      {/* Shield */}
      <path
        d="M32 6c7 5 14 6 22 6v16c0 12.5-8.6 21.9-21.1 29.5-0.6 0.4-1.3 0.4-1.9 0C18.6 49.9 10 40.5 10 28V12c8 0 15-1 22-6z"
        fill="url(#silverGrad)"
        opacity="0.9"
      />
      {/* Inner outline */}
      <path
        d="M32 10c6 4 12 5 18 5v12c0 9.9-6.8 17.2-16.6 23-0.3 0.2-0.6 0.2-1 0C22.6 44.2 16 36.9 16 27V15c6 0 12-1 16-5z"
        fill="#0A0A0B"
        opacity="0.85"
      />
      {/* Silver S */}
      <path
        d="M41 24.5c0-4.6-3.7-7.5-9.7-7.5-4 0-7.6 1.1-10.5 3.3l3 4.6c2.3-1.6 4.8-2.4 7.2-2.4 2.2 0 3.5 0.7 3.5 2 0 1-0.8 1.7-2.6 2.1l-3.6 0.8c-5 1.1-7.8 3.7-7.8 7.7 0 4.9 3.9 8.1 10 8.1 3.7 0 7.4-1 10.2-2.8l-2.7-4.8c-2.2 1.2-4.7 2-7.2 2-2.6 0-4-0.8-4-2.2 0-1.1 0.9-1.8 2.8-2.2l3.8-0.9c5-1.1 7.6-3.6 7.6-7.8z"
        fill="url(#silverGrad)"
      />
    </svg>
  );
}
