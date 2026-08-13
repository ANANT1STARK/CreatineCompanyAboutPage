'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { anton } from './fonts';

const NAV_ITEMS = [
  {
    label: 'HOME',
    href: '/',
  },
  {
    label: 'ABOUT US',
    href: '/about',
  },
  {
    label: 'CONTACT',
    href: '/contactUs',
  },
  {
    label: 'BLOG',
    href: '/blogs',
  },
];

export default function NavigationMenu({
  backgroundImage = null,
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      {/* =========================================
          HAMBURGER
      ========================================= */}

      <button
  type="button"
  aria-label={open ? 'Close menu' : 'Open menu'}
  aria-expanded={open}
  onClick={() => setOpen((value) => !value)}
  className="
    fixed
    left-1/2
    top-2
    z-[9999]
    flex
    h-8
    w-10
    -translate-x-1/2
    items-center
    justify-center

    sm:top-6
    sm:h-10
    sm:w-12
  "
>
  <span className="relative block h-[14px] w-[28px] sm:h-[18px] sm:w-[40px]">
    {/* Top line */}
    <span
      className={`
        absolute
        left-0
        top-[12px]
        h-[2px]
        w-full
        bg-white
        transition-all
        duration-300
        ${open ? 'top-[6px] -rotate-135' : ''}
        sm:${open ? 'top-[8px]' : ''}
      `}
    />
 

    {/* Middle line */}
    <span
      className={`
        absolute
        left-0
        top-[6px]
        h-[2px]
        w-full
        bg-white
        transition-all
        duration-300
        ${open ? 'opacity-0' : 'opacity-100'}
        sm:top-[8px]
      `}
    />

    {/* Bottom line */}
    <span
      className={`
        absolute
        left-0
        top-[12px]
        h-[2px]
        w-full
        bg-white
        transition-all
        duration-300
        ${open ? 'top-[6px] -rotate-45' : ''}
        sm:${open ? 'top-[8px]' : ''}
      `}
    />

  </span>
</button>

      {/* =========================================
          MENU
      ========================================= */}

      <div
        className={`
          fixed
          inset-0
          z-[90]
          overflow-hidden
          transition-opacity
          duration-500

          ${
            open
              ? 'pointer-events-auto opacity-100'
              : 'pointer-events-none opacity-0'
          }
        `}
      >
        {/* Background image */}
        {backgroundImage && (
          <Image
            src={backgroundImage}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        )}

        {/* Brown overlay */}
        <div className="absolute inset-0 bg-[#502300]/90" />

        {/* Extra darkness */}
        <div className="absolute inset-0 bg-black/10" />

        {/* Navigation */}
        <div className="relative z-10 flex h-full w-full items-center justify-center px-5">
          <nav className="flex flex-col items-center text-center">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="
                  group
                  relative
                  py-1
                  text-[#FDF1DA]
                  transition-colors
                  duration-300
                  hover:text-[#BD966E]
                "
              >
                <span
                  className={`
                    ${anton.className}
                    block
                    text-[clamp(3rem,10vw,8rem)]
                    uppercase
                    leading-[0.82]
                    tracking-tight
                  `}
                >
                  {item.label}
                </span>

                <span
                  className="
                    absolute
                    bottom-0
                    left-1/2
                    h-[2px]
                    w-0
                    -translate-x-1/2
                    bg-[#FDF1DA]
                    transition-all
                    duration-300
                    group-hover:w-full
                  "
                />
              </Link>
            ))}
          </nav>
        </div>

        {/* Close */}
        <button
          type="button"
          onClick={() => setOpen(false)}
          className={`
            ${anton.className}
            absolute
            bottom-6
            left-1/2
            z-20
            -translate-x-1/2
            text-sm
            uppercase
            tracking-wide
            text-[#FDF1DA]
          `}
        >
          CLOSE
        </button>
      </div>
    </>
  );
}