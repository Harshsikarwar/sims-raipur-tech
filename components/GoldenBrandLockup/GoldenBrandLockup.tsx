"use client";

import { useId } from "react";
import styles from "./GoldenBrandLockup.module.css";

type GoldenBrandLockupProps = {
  /** Optional custom logo image path, e.g. "/images/sims-logo.jpg" */
  logoSrc?: string;
  className?: string;
};

export default function GoldenBrandLockup({
  logoSrc,
  className = "",
}: GoldenBrandLockupProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `simsGold-${uid}`;
  const hiId = `simsGoldHi-${uid}`;
  const filterId = `simsGold3d-${uid}`;

  return (
    <div className={`${styles.lockup} ${className}`}>
      {logoSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logoSrc} alt="" className={styles.logo} />
      ) : (
        <svg
          className={styles.goldTree}
          viewBox="0 0 120 84"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={gradId}
              x1="18"
              y1="8"
              x2="102"
              y2="78"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#fff3b0" />
              <stop offset="28%" stopColor="#facc15" />
              <stop offset="55%" stopColor="#f59e0b" />
              <stop offset="82%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#fef08a" />
            </linearGradient>
            <linearGradient
              id={hiId}
              x1="60"
              y1="4"
              x2="60"
              y2="78"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
              <stop offset="45%" stopColor="#fef08a" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#78350f" stopOpacity="0.55" />
            </linearGradient>
            <filter
              id={filterId}
              x="-15%"
              y="-15%"
              width="130%"
              height="135%"
            >
              <feDropShadow
                dx="0"
                dy="2.5"
                stdDeviation="2"
                floodColor="#451a03"
                floodOpacity="0.85"
              />
              <feDropShadow
                dx="0"
                dy="0"
                stdDeviation="3.5"
                floodColor="#facc15"
                floodOpacity="0.35"
              />
            </filter>
          </defs>
          <g filter={`url(#${filterId})`}>
            {/* Trunk & spreading roots */}
            <path
              d="M54 44 C54 57 48 66 28 73 C21 75 14 76 10 76 C22 78 36 76 47 72 C53 70 57 71 60 73 C63 71 67 70 73 72 C84 76 98 78 110 76 C106 76 99 75 92 73 C72 66 66 57 66 44 C66 37 72 31 82 25 L78 22 C70 27 65 31 63 35 L63 18 L57 18 L57 35 C55 31 50 27 42 22 L38 25 C48 31 54 37 54 44 Z"
              fill={`url(#${gradId})`}
            />
            {/* Branches */}
            <path
              d="M57 36 C49 30 39 27 29 28 L31 31 C40 31 48 34 55 40 Z M63 36 C71 30 81 27 91 28 L89 31 C80 31 72 34 65 40 Z M58 29 C53 22 46 17 38 15 L40 19 C47 21 53 25 57 32 Z M62 29 C67 22 74 17 82 15 L80 19 C73 21 67 25 63 32 Z"
              fill={`url(#${gradId})`}
            />
            {/* Canopy leaves */}
            <g fill={`url(#${gradId})`}>
              <ellipse cx="60" cy="10" rx="5.5" ry="3.2" />
              <ellipse cx="48" cy="12" rx="5.2" ry="3" transform="rotate(-18 48 12)" />
              <ellipse cx="72" cy="12" rx="5.2" ry="3" transform="rotate(18 72 12)" />
              <ellipse cx="36" cy="17" rx="5.2" ry="3" transform="rotate(-28 36 17)" />
              <ellipse cx="84" cy="17" rx="5.2" ry="3" transform="rotate(28 84 17)" />
              <ellipse cx="26" cy="24" rx="5.2" ry="3" transform="rotate(-36 26 24)" />
              <ellipse cx="94" cy="24" rx="5.2" ry="3" transform="rotate(36 94 24)" />
              <ellipse cx="19" cy="33" rx="5" ry="2.8" transform="rotate(-40 19 33)" />
              <ellipse cx="101" cy="33" rx="5" ry="2.8" transform="rotate(40 101 33)" />
              <ellipse cx="53" cy="19" rx="4.8" ry="2.8" transform="rotate(-12 53 19)" />
              <ellipse cx="67" cy="19" rx="4.8" ry="2.8" transform="rotate(12 67 19)" />
              <ellipse cx="41" cy="24" rx="4.8" ry="2.8" transform="rotate(-22 41 24)" />
              <ellipse cx="79" cy="24" rx="4.8" ry="2.8" transform="rotate(22 79 24)" />
              <ellipse cx="30" cy="32" rx="4.8" ry="2.8" transform="rotate(-24 30 32)" />
              <ellipse cx="90" cy="32" rx="4.8" ry="2.8" transform="rotate(24 90 32)" />
              <ellipse cx="23" cy="40" rx="4.6" ry="2.7" transform="rotate(-16 23 40)" />
              <ellipse cx="97" cy="40" rx="4.6" ry="2.7" transform="rotate(16 97 40)" />
              <ellipse cx="47" cy="28" rx="4.4" ry="2.6" transform="rotate(-10 47 28)" />
              <ellipse cx="73" cy="28" rx="4.4" ry="2.6" transform="rotate(10 73 28)" />
              <ellipse cx="60" cy="23" rx="4.6" ry="2.7" />
            </g>
            {/* 3D specular highlight overlay */}
            <path
              d="M54 44 C54 57 48 66 28 73 C38 74 51 70 60 72 C69 70 82 74 92 73 C72 66 66 57 66 44 L63 18 L57 18 Z"
              fill={`url(#${hiId})`}
            />
          </g>
        </svg>
      )}
      <div className={styles.brandName}>
        <span className={styles.brandMain}>SIMS</span>
        <span className={styles.brandSub}>RAIPUR TECH</span>
      </div>
    </div>
  );
}
