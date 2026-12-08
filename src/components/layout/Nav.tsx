import { useState } from "react";

import { NAV_ITEMS } from "../../data/siteData";

export function Nav({
  scrolled,
  theme,
  onToggleTheme,
}: {
  scrolled: boolean;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`site-header fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "is-scrolled" : ""}`}
      style={{
        background: scrolled ? "var(--nav-background)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(217,173,39,0.15)" : "none",
        backdropFilter: scrolled ? "blur(8px)" : "none",
      }}
    >
      <nav className="flex items-center justify-between gap-2 px-6 md:px-12 py-4">
        <a href="#" className="flex items-center leading-none">
          <img
            src="/images/cropped-MAIN.png"
            alt="Advantage Air Travel"
            className="block h-10 w-32 object-contain md:h-12 md:w-40"
          />
        </a>
        <a href="#contact" className="hidden sm:block lg:hidden btn-primary text-sm">
          Book Charter
        </a>
        <ul className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="nav-link text-[0.8rem] font-600 uppercase tracking-widest text-[#a8a8a8]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="hidden lg:block btn-primary text-sm">
          Book Charter
        </a>
        <button
          type="button"
          className="theme-toggle shrink-0"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          {theme === "dark" ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
            </svg>
          )}
        </button>
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span
            className={`block w-6 h-0.5 bg-[#F5F3EF] transition-transform ${open ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#F5F3EF] transition-opacity ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#F5F3EF] transition-transform ${open ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </nav>
      {open && (
        <div className="mobile-menu lg:hidden bg-[#231F20] border-t border-[rgba(217,173,39,0.15)] px-6 py-6 flex flex-col gap-4">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="font-display font-600 text-lg uppercase tracking-widest text-[#a8a8a8] hover:text-[#D9AD27] transition-colors"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a href="#contact" className="btn-primary text-sm mt-2 text-center">
            Book Charter
          </a>
        </div>
      )}
    </header>
  );
}
