'use client';

 
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/lib/site';

const photographyLinks = [
  {
    title: 'All photography services',
    href: '/freelance-photographer-in-lagos',
  },
  {
    title: 'Fashion & editorial photography',
    href: '/photography/fashion-editorial',
  },
  {
    title: 'Product photography',
    href: '/photography/product-photography',
  },
  {
    title: 'Professional headshots',
    href: '/photography/professional-headshots',
  },
];

export function Availability() {
  return (
    <span className="availability">
      <i aria-hidden="true" />
      {site.availability}
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();

  const [photographyOpen, setPhotographyOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const photographyActive =
    pathname === '/freelance-photographer-in-lagos' ||
    pathname.startsWith('/photography/');

  useEffect(() => {
    setPhotographyOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutsideClick(event: PointerEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setPhotographyOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape' && photographyOpen) {
        setPhotographyOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [photographyOpen]);

  return (
    <header className="header dual-header">

<a
  className="wordmark"
  href="/"
  aria-label="Muiz homepage"
>
  MUIZ
</a>

      <nav aria-label="Main navigation">

        {/* Photography dropdown */}

        <div
          ref={dropdownRef}
          className={`nav-photography ${
            photographyOpen ? 'is-open' : ''
          }`}
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse') {
              setPhotographyOpen(true);
            }
          }}
          onPointerLeave={(event) => {
            if (
              event.pointerType === 'mouse' &&
              !event.currentTarget.contains(document.activeElement)
            ) {
              setPhotographyOpen(false);
            }
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setPhotographyOpen(false);
            }
          }}
        >

          <button
            ref={triggerRef}
            type="button"
            className={`nav-photography-trigger ${
              photographyActive ? 'is-active' : ''
            }`}
            aria-expanded={photographyOpen}
            aria-controls="photography-dropdown"
            onClick={(event) => {
              if (event.detail === 0) {
                setPhotographyOpen((previous) => !previous);
              } else if (
                window.matchMedia('(hover: hover) and (pointer: fine)').matches
              ) {
                setPhotographyOpen(true);
              } else {
                setPhotographyOpen((previous) => !previous);
              }
            }}
          >
            Photography

            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 9L12 15L18 9"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

          </button>

          <div
            id="photography-dropdown"
            className="nav-photography-panel"
          >

            <div className="nav-photography-menu">

              <p className="nav-photography-label">
                Photography services
              </p>

              {photographyLinks.map((item, index) => {
                const active =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

                return (
            <a
  key={item.href}
  href={item.href}
  className={`nav-photography-link ${
    index === 0 ? 'nav-photography-overview' : ''
  } ${active ? 'is-active' : ''}`}
  aria-current={
    pathname === item.href ? 'page' : undefined
  }
  onClick={() => setPhotographyOpen(false)}
>
  <span>{item.title}</span>

  <span
    className="nav-photography-arrow"
    aria-hidden="true"
  >
    ↗
  </span>

</a>
                );
              })}

            </div>

          </div>

        </div>

     <a href="/modelling">Modelling</a>

<a href="/journal">Journal</a>

      </nav>
<a className="header-enquire" href="/#booking">
  Enquire
  <span aria-hidden="true">↗</span>
</a>

    </header>
  );
} 