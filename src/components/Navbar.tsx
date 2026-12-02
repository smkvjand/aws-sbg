'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BuilderGroupLogo } from './BuilderGroupLogo';

interface NavbarProps {
  onOpenJoinModal: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#what-we-do', label: 'What We Do' },
  { href: '#sessions', label: 'Sessions' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenJoinModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-surface/85 backdrop-blur-md border-b border-outline">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl h-14 md:h-16 flex items-center justify-between gap-gutter-sm md:gap-gutter-lg">
        {/* Zone 1: Brand Lockup matching reference logo */}
        <a
          href="#home"
          className="flex items-center shrink-0 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
          aria-label="AWS Student Builder Group home"
        >
          <BuilderGroupLogo compactOnMobile size="sm" />
        </a>

        {/* Zone 2: Clean single-line Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-body-sm text-on-surface-variant hover:text-on-surface first:text-on-surface first:hover:text-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-gutter-xs md:gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onOpenJoinModal}
            className="inline-flex items-center justify-center bg-primary text-on-primary px-gutter-md md:px-gutter-lg py-gutter-xs md:py-gutter-sm rounded-full font-body text-label-sm md:text-body-sm font-semibold whitespace-nowrap shrink-0 transition-transform duration-state-change ease-state-change hover:opacity-90 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
          >
            <span className="md:hidden">Join</span>
            <span className="hidden md:inline">Join Community</span>
          </button>

          <button
            type="button"
            id="mobile-menu-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 bg-surface-container-low border border-outline flex items-center justify-center rounded-full text-on-surface hover:border-outline-strong transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Collapsible Touch-Friendly Mobile Nav */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-outline bg-surface-container-low px-gutter-md py-gutter-md flex flex-col gap-gutter-sm"
        >
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`py-gutter-sm text-body-sm text-on-surface hover:text-primary transition-colors ${
                index < NAV_LINKS.length - 1 ? 'border-b border-outline' : ''
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
