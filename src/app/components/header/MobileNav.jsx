"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  function handleToggleMenu() {
    setIsOpen((prev) => !prev);
  }

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Why Apex", href: "#why-apex" },
    { label: "Our Work", href: "#our-work" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="mobile-nav">
      <div className="mobile-nav__bar">
        <Link href="/" className="nav-logo">
          <span className="nav-logo__symbol">A</span>
          <span>Apex Electrical</span>
        </Link>

        <div className="mobile-nav__actions">
          <a href="tel:+441215550198" className="mobile-nav__phone">
            0121 555 0198
          </a>

          <button
            type="button"
            aria-label={
              isOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isOpen}
            aria-controls="mobile-nav-panel"
            onClick={handleToggleMenu}
            className={`menu-btn ${isOpen ? "btn-close" : "btn-open"}`}
          ></button>
        </div>
      </div>

      <nav
        className={`mobile-nav__panel ${isOpen ? "is-open" : ""}`}
        aria-hidden={!isOpen}
      >
        <ul className="mobile-nav__list">
          {navLinks.map((link) => {
            return (
              <li key={link.href}>
                <a href={link.href} onClick={handleToggleMenu}>
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mobile-nav__footer">
          <strong>Emergency Call-out</strong>
          <a href="tel:+441215550198">0121 555 0198</a>
        </div>
      </nav>
    </div>
  );
}
