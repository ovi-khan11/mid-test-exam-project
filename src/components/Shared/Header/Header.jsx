import React, { useState, useEffect, useRef } from 'react';

const SECTIONS = ['home', 'about', 'services', 'experiences', 'review', 'contact'];

export default function Header() {
  const [active, setActive] = useState(SECTIONS[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef();

  // Close menu if clicked outside
  useEffect(() => {
    function listener(e) {
      if (menuRef.current && !menuRef.current.contains(e.target))
        setMenuOpen(false);
    }
    if (menuOpen) document.addEventListener('mousedown', listener);
    else document.removeEventListener('mousedown', listener);
    return () => document.removeEventListener('mousedown', listener);
  }, [menuOpen]);

  // IntersectionObserver to update active section on scroll
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const obs = new IntersectionObserver(entries => {
      const vis = entries
        .filter(e => e.isIntersecting && SECTIONS.includes(e.target.id))
        .sort((a, b) => SECTIONS.indexOf(a.target.id) - SECTIONS.indexOf(b.target.id));
      if (vis[0] && vis[0].target.id !== active) {
        setActive(vis[0].target.id);
      }
    }, { threshold: 0, rootMargin: '-60% 0px' });

    SECTIONS.forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    return () => obs.disconnect();
  }, [active]);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-black bg-opacity-90">
      <div className="container mx-auto px-4 lg:px-8 flex justify-between items-center py-4">
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="text-yellow-400 font-bold text-xl"
        >
          Professional
        </a>
        <div className="relative lg:hidden" ref={menuRef}>
          <button
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            className="p-2 text-white btn btn-ghost btn-square"
          >
            {menuOpen ? (
              <svg
                className="h-6 w-6 stroke-current"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6 stroke-current"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>

          {/* Dropdown menu below button */}
          <ul
            className={`absolute right-0 mt-2 w-40 bg-base-100 shadow-lg rounded-md overflow-hidden ${menuOpen ? 'block' : 'hidden'}`}
          >
            {SECTIONS.map(id => {
              const isActive = id === active;
              const label = id[0].toUpperCase() + id.slice(1);
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-4 py-3 text-base transition-colors ${isActive ? 'bg-yellow-100 text-yellow-600 font-semibold' : 'hover:bg-gray-100'}`}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Desktop links */}
        <ul className="hidden lg:flex lg:space-x-8">
          {SECTIONS.map(id => {
            const isActive = id === active;
            const label = id[0].toUpperCase() + id.slice(1);
            return (
              <li key={id} className="relative">
                <a
                  href={`#${id}`}
                  className={`text-lg transition-colors ${isActive ? 'text-yellow-400 font-bold' : 'text-white hover:text-gray-400'}`}
                >
                  {label}
                </a>
                {isActive && (
                  <span className="absolute bottom-[-2px] left-0 h-[2px] w-full bg-yellow-400" />
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
