import React from 'react';
import { navItems } from '../utils/constants';
import Container from './Container';
import Icon from './Icon';

const Footer = React.memo(() => (
  <footer className="border-t border-arctic/10 bg-noir py-10">
    <Container className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
      <div>
        <a href="#top" className="flex items-center gap-3" aria-label="NexaForge AI home">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-forsythia text-noir">
            <Icon name="cube-16-solid" className="h-5 w-5" />
          </span>
          <span className="font-mono text-sm font-bold uppercase tracking-[0.18em] text-arctic">NexaForge</span>
        </a>
        <p className="mt-3 text-sm text-mint/62">Enterprise AI automation with evidence built in.</p>
      </div>
      <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} className="text-sm text-mint/68 transition hover:text-forsythia">
            {item.label}
          </a>
        ))}
      </nav>
      <p className="text-sm text-mint/56">© 2026 NexaForge AI</p>
    </Container>
  </footer>
));

Footer.displayName = 'Footer';

export default Footer;
