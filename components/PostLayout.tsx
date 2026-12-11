'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import ArticleShare from './ArticleShare';
import InstagramBanner from './InstagramBanner';

type TocItem = {
  id: string;
  label: string;
  level: 2 | 3;
  parentId?: string;
};

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'section';

export default function PostLayout({
  title,
  excerpt,
  date,
  heroImage = '/images/chess1.png',
  readTime,
  children,
}: {
  title: string;
  excerpt: string;
  date: string;
  heroImage?: string;
  readTime?: number;
  children: ReactNode;
}) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const [toc, setToc] = useState<TocItem[]>([]);
  const [active, setActive] = useState('');
  const [minutes, setMinutes] = useState<number | null>(readTime ?? null);

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;

    // Include all H2 headings and explicitly selected H3 headings.
    const heads = Array.from(
      body.querySelectorAll<HTMLElement>('h2, h3[data-toc]')
    );

    const used = new Set<string>();
    let currentParentId: string | undefined;

    const items: TocItem[] = heads.map((h) => {
      const label = h.dataset.toc || h.textContent || '';
      const level = h.tagName === 'H2' ? 2 : 3;

      let id = h.id || slugify(label);

      while (used.has(id)) id += '-2';

      used.add(id);
      h.id = id;

      if (level === 2) {
        currentParentId = id;
      }

      return {
        id,
        label,
        level,
        parentId: level === 3 ? currentParentId : undefined,
      };
    });

    setToc(items);

    if (readTime == null) {
      const words = (body.textContent || '').trim().split(/\s+/).length;
      setMinutes(Math.max(1, Math.round(words / 220)));
    }

    let frame = 0;

    const updateActiveHeading = () => {
      let current = '';

      for (const heading of heads) {
        if (heading.getBoundingClientRect().top <= 140) {
          current = heading.id;
        } else {
          break;
        }
      }

      setActive(current);
    };

    const handleScroll = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(updateActiveHeading);
    };

    updateActiveHeading();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    window.addEventListener('resize', handleScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [readTime, children]);

  return (
    <main id="main" className="post-page">
      <header className="post-hero">
        <Image src={heroImage} alt="" fill priority sizes="100vw" className="post-hero-img" />
        <div className="post-wrap">
        <div className="post-hero-inner">
          <a href="/journal" className="post-eyebrow">Journal</a>
          <p className="post-meta">
            <time dateTime={date}>{date}</time>
            {minutes ? <> &nbsp;•&nbsp; {minutes} min read</> : null}
          </p>

     <h1>{title}</h1>
       
        </div>
        </div>
      </header>

      <div className="post-layout post-wrap">
        <aside className="post-side">
          <div className="post-side-inner">
            <p className="post-side-label">On this page</p>
        
        
        
        
      <ol className="post-toc">

  {toc.filter((t) => t.level === 2).map((t, i) => {

    const subheadings = toc.filter(
      (item) => item.level === 3 && item.parentId === t.id
    );

    const hasChildren = subheadings.length > 0;

    const isExpanded =
      active === t.id ||
      subheadings.some((item) => item.id === active);

    return (

      <li
        key={t.id}
        className={`post-toc-item ${
          isExpanded ? 'is-expanded' : ''
        }`}
      >

        <a
          href={`#${t.id}`}
          className={isExpanded ? 'is-active' : undefined}
          aria-current={active === t.id ? 'location' : undefined}
          onClick={(e) => {
            e.preventDefault();

            const el = document.getElementById(t.id);

            if (!el) return;

            const top =
              el.getBoundingClientRect().top +
              window.scrollY -
              110;

            window.scrollTo({
              top,
              behavior: 'smooth',
            });

            history.replaceState(null, '', `#${t.id}`);

            setActive(t.id);
          }}
        >

          <span>
            {i + 1}. {t.label}
          </span>

          {hasChildren && (
            <span
              className={`post-toc-chevron ${
                isExpanded ? 'is-open' : ''
              }`}
              aria-hidden="true"
            >
              ›
            </span>
          )}

        </a>

        {hasChildren && isExpanded && (

          <ol className="post-toc-children">

            {subheadings.map((sub) => (

              <li key={sub.id}>

                <a
                  href={`#${sub.id}`}
                  className={
                    active === sub.id ? 'is-active' : undefined
                  }
                  aria-current={
                    active === sub.id ? 'location' : undefined
                  }
                  onClick={(e) => {
                    e.preventDefault();

                    const el = document.getElementById(sub.id);

                    if (!el) return;

                    const top =
                      el.getBoundingClientRect().top +
                      window.scrollY -
                      110;

                    window.scrollTo({
                      top,
                      behavior: 'smooth',
                    });

                    history.replaceState(
                      null,
                      '',
                      `#${sub.id}`
                    );

                    setActive(sub.id);
                  }}
                >
                  {sub.label}
                </a>

              </li>

            ))}

          </ol>

        )}

      </li>

    );

  })}

</ol>


            <ArticleShare title={title} />
          </div>
        </aside>

        <div className="post-content">
          <div ref={bodyRef} className="post-body prose">{children}</div>
          <InstagramBanner />
        </div>
      </div>
    </main>
  );
}
