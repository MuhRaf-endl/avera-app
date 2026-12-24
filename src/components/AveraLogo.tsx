import React, { useId } from 'react';

interface AveraLogoProps {
  variant?: 'icon-sage' | 'icon-forest' | 'icon-light' | 'mark';
  size?: number;
  showWordmark?: boolean;
  subtitle?: string;
  className?: string;
}

export function AveraLogo({
  variant = 'icon-sage',
  size = 36,
  showWordmark = false,
  subtitle,
  className = '',
}: AveraLogoProps) {
  const reactId = useId();
  const sageGradId = `avera-sage-${reactId.replace(/:/g, '')}`;
  const iconSvg =
    variant === 'mark' ? (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Subtle outer botanical arcs */}
        <path
          d="M15 26C12.5 34.5 15.5 43.5 22.5 48.5"
          stroke="#7A9D82"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M36 51C44.5 49 50.5 42 52 33"
          stroke="#A8F5B8"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Leaf body with soft mint-to-sage fill */}
        <path
          d="M21 44C21.5 28.5 31.5 19.5 46 18.5C45.5 33 36.5 43 21 44Z"
          fill="#CBE8D1"
          stroke="#7A9D82"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Center vein & stem */}
        <path
          d="M17.5 49.5C22.5 40.5 32.5 31.5 42 23"
          stroke="#2D4B37"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        {/* Subtle inner veins */}
        <path
          d="M29 36L28.5 29M34 31L39 31.5"
          stroke="#7A9D82"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.8"
        />
        {/* 4-point sparkle star */}
        <path
          d="M19 10L21 15.2L26.2 17.2L21 19.2L19 24.4L17 19.2L11.8 17.2L17 15.2L19 10Z"
          fill="#7A9D82"
        />
      </svg>
    ) : variant === 'icon-light' ? (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="62"
          height="62"
          rx="16"
          fill="#FFFFFF"
          stroke="#DEE6E0"
          strokeWidth="2"
        />
        <path
          d="M17 29C15.5 36.5 18 43.5 24 47.5"
          stroke="#7A9D82"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M36 49.5C43 47.5 48 41.5 49.5 34.5"
          stroke="#A8F5B8"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M21.5 43.5C22 29.5 31 21 44.5 20C44 33 35.5 42.5 21.5 43.5Z"
          fill="#D7EFE0"
          stroke="#7A9D82"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M18.5 48C23.5 39.5 32.5 31 41 24"
          stroke="#2D4B37"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M19.5 13L21.2 17.4L25.6 19.1L21.2 20.8L19.5 25.2L17.8 20.8L13.4 19.1L17.8 17.4L19.5 13Z"
          fill="#7A9D82"
        />
      </svg>
    ) : variant === 'icon-forest' ? (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="16" fill="#2D4B37" />
        <path
          d="M17 29C15.5 36.5 18 43.5 24 47.5"
          stroke="#A8F5B8"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.65"
        />
        <path
          d="M36 49.5C43 47.5 48 41.5 49.5 34.5"
          stroke="#A8F5B8"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d="M21.5 43.5C22 29.5 31 21 44.5 20C44 33 35.5 42.5 21.5 43.5Z"
          fill="#7A9D82"
          fillOpacity="0.32"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M18.5 48C23.5 39.5 32.5 31 41 24"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M19.5 13L21.2 17.4L25.6 19.1L21.2 20.8L19.5 25.2L17.8 20.8L13.4 19.1L17.8 17.4L19.5 13Z"
          fill="#A8F5B8"
        />
      </svg>
    ) : (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={sageGradId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8EB296" />
            <stop offset="100%" stopColor="#6B8E73" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill={`url(#${sageGradId})`} />
        <path
          d="M17 29C15.5 36.5 18 43.5 24 47.5"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.65"
        />
        <path
          d="M36 49.5C43 47.5 48 41.5 49.5 34.5"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.48"
        />
        <path
          d="M21.5 43.5C22 29.5 31 21 44.5 20C44 33 35.5 42.5 21.5 43.5Z"
          fill="#FFFFFF"
          fillOpacity="0.16"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M18.5 48C23.5 39.5 32.5 31 41 24"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M19.5 13L21.2 17.4L25.6 19.1L21.2 20.8L19.5 25.2L17.8 20.8L13.4 19.1L17.8 17.4L19.5 13Z"
          fill="#FFFFFF"
        />
      </svg>
    );

  if (!showWordmark) {
    return <span className={`inline-flex items-center ${className}`}>{iconSvg}</span>;
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {iconSvg}
      <span className="flex flex-col leading-none">
        <span className="text-xl font-bold tracking-tight text-avera-forest font-display">
          Avera
        </span>
        {subtitle && (
          <span className="text-[11px] font-medium text-avera-sage-dark mt-1 leading-tight">
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );
}
