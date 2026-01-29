"use client";

import React, { useState, useEffect, useRef } from 'react';

const AnimatedNavLink = ({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: () => void }) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className="relative h-5 overflow-hidden flex items-center group"
    >
      <div className="flex flex-col transition-transform duration-300 ease-out">
        {/* <span className="text-sm text-navy/70 h-5 flex items-center">
          {children}
        </span> */}
        <span className="text-sm text-navy font-medium h-5 flex items-center">
          {children}
        </span>
      </div>
    </a>
  );
};

export function MiniNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [headerShapeClass, setHeaderShapeClass] = useState('rounded-full');
  const shapeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (shapeTimeoutRef.current) {
      clearTimeout(shapeTimeoutRef.current);
    }

    if (isOpen) {
      setHeaderShapeClass('rounded-xl');
    } else {
      shapeTimeoutRef.current = setTimeout(() => {
        setHeaderShapeClass('rounded-full');
      }, 300);
    }

    return () => {
      if (shapeTimeoutRef.current) {
        clearTimeout(shapeTimeoutRef.current);
      }
    };
  }, [isOpen]);

  const logoElement = (
    <a href="#" className="font-serif text-lg font-semibold tracking-tight text-navy">
      ALPHA FORTIS
    </a>
  );

  const navLinksData = [
    { label: 'About', href: '#about' },
    { label: 'Products', href: '#products' },
    { label: 'Industries', href: '#industries' },
    { label: 'Compliance', href: '#compliance' },
  ];

  const ctaButtonElement = (
    <a
      href="#contact"
      className="relative overflow-hidden px-5 py-2 text-xs font-medium uppercase tracking-widest text-cream bg-navy rounded-full transition-all duration-300 hover:bg-copper"
    >
      Inquiries
    </a>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4">
      <div
        className={`bg-cream/80 backdrop-blur-xl border border-navy/10 shadow-lg shadow-navy/10 transition-all duration-300 ease-in-out w-full max-w-4xl ${headerShapeClass}`}
      >
        <div className="flex items-center justify-between h-14 px-6">
          {/* Logo */}
          <div className="flex items-center">
            {logoElement}
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinksData.map((link) => (
              <AnimatedNavLink key={link.label} href={link.href}>
                {link.label}
              </AnimatedNavLink>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden md:flex items-center">
            {ctaButtonElement}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 text-navy focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className="flex flex-col gap-3 px-6 pb-4">
            {navLinksData.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm text-navy/70 hover:text-navy transition-colors py-2"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-2 px-6 pb-6">
            {ctaButtonElement}
          </div>
        </div>
      </div>
    </header>
  );
}