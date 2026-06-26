import React, { useCallback, useState } from 'react';
import { navItems } from '../utils/constants';
import Container from './Container';
import Icon from './Icon';

const Navbar = React.memo(() => {
  const [open, setOpen] = useState(false);
  const toggleMenu = useCallback(() => setOpen((value) => !value), []);
  const closeMenu = useCallback(() => setOpen(false), []);

  return (
    <header className="sticky top-0 z-50 border-b border-arctic/10 bg-noir/82 backdrop-blur-xl">
      <Container className="flex min-h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-3" aria-label="NexaForge AI home">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-forsythia text-noir">
            <Icon name="cube-16-solid" className="h-5 w-5" loading="eager" />
          </span>
          <span className="font-mono text-sm font-bold uppercase tracking-[0.18em] text-arctic">NexaForge</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-mint/78 transition hover:text-forsythia">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href="#pricing" className="btn btn-secondary">View pricing</a>
          <a href="#cta" className="btn btn-primary">Book demo</a>
        </div>

        <button className="btn btn-secondary px-3 md:hidden" type="button" onClick={toggleMenu} aria-expanded={open} aria-controls="mobile-nav" aria-label="Toggle navigation">
          <Icon name={open ? 'x-mark' : 'chevron-down'} className="h-5 w-5" loading="eager" />
        </button>
      </Container>
      <div id="mobile-nav" className={`md:hidden ${open ? 'block' : 'hidden'}`}>
        <Container className="grid gap-2 pb-5">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu} className="rounded-md border border-arctic/10 bg-arctic/[0.04] px-4 py-3 text-sm font-medium text-mint">
              {item.label}
            </a>
          ))}
        </Container>
      </div>
    </header>
  );
});

Navbar.displayName = 'Navbar';

export default Navbar;
