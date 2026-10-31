import React from 'react';

interface CredPilotLogoProps {
  className?: string;
  size?: number | string;
}

/**
 * Official CredPilot vector logo based on favicon.svg
 */
export const CredPilotLogo: React.FC<CredPilotLogoProps> = ({
  className = 'w-8 h-8 rounded-xl',
  size,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 1024 1024"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`overflow-hidden shrink-0 ${className}`}
    >
      <rect width="1024" height="1024" rx="220" fill="black" />
      <path
        d="M536 120C605.487 120 672.127 147.603 721.262 196.738C770.396 245.873 798 312.513 798 382C798 451.487 770.396 518.127 721.262 567.262C672.127 616.396 605.487 644 536 644V520C572.6 520 607.701 505.461 633.581 479.581C659.461 453.701 674 418.6 674 382C674 345.4 659.461 310.299 633.581 284.419C607.701 258.539 572.6 244 536 244V120Z"
        fill="#CDFA27"
      />
      <path
        d="M536 244C452.722 244 372.855 277.082 313.968 335.968C255.082 394.855 222 474.722 222 558C222 641.278 255.082 721.145 313.968 780.032C372.855 838.918 452.722 872 536 872V748C485.609 748 437.282 727.982 401.65 692.35C366.018 656.718 346 608.391 346 558C346 507.609 366.018 459.282 401.65 423.65C437.282 388.018 485.609 368 536 368V244Z"
        fill="#CDFA27"
      />
    </svg>
  );
};
