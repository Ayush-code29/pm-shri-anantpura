
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Academics", href: "#academics" },
  { name: "Facilities", href: "#facilities" },
  { name: "Gallery", href: "#gallery" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e8e5dc] bg-white shadow-[0_2px_12px_rgba(35,55,43,0.05)]">

      <div className="mx-auto flex min-h-[76px] max-w-[1500px] items-center justify-between gap-2 px-3 sm:min-h-[88px] sm:px-6 lg:min-h-[100px] lg:px-8 xl:px-12">

        {/* School Branding */}
        <a
          href="#home"
          onClick={closeMenu}
          className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3 lg:flex-none lg:gap-4"
        >
          {/* Logo */}
          <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center sm:h-[66px] sm:w-[66px] lg:h-[82px] lg:w-[82px]">
            <img
              src="/navlogo.png"
              alt="PM SHRI School Logo"
              className="h-full w-full object-contain"
            />
          </div>

          {/* School Name */}
          <div className="min-w-0 border-l border-[#dedbd1] pl-2.5 sm:pl-3.5 lg:pl-4">
            <span className="mb-1 block text-[8px] font-bold uppercase tracking-[1.7px] text-[#a47d45] sm:text-[9px] sm:tracking-[2.2px] lg:text-[10px]">
              PM SHRI School
            </span>

            <span className="block max-w-[210px] font-serif text-[12px] font-bold leading-[1.2] tracking-[-0.2px] text-[#294b3b] min-[390px]:text-[14px] sm:max-w-none sm:text-[18px] lg:text-[22px]">
              Government Higher Secondary School
            </span>

            <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.7px] text-[#777d75] min-[390px]:text-[9px] sm:text-[10px] sm:tracking-[1.2px] lg:text-[11px]">
              Anantpura, Tikamgarh (M.P.)
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden shrink-0 items-center gap-6 lg:flex xl:gap-9">
          <nav className="flex items-center gap-6 xl:gap-9">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className={`group relative py-3 text-[13px] font-semibold transition-colors duration-200 ${
                  index === 0
                    ? "text-[#294b3b]"
                    : "text-[#626b64] hover:text-[#294b3b]"
                }`}
              >
                {link.name}

                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-[#b58b50] transition-all duration-300 ${
                    index === 0 ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="flex items-center gap-3 border border-[#294b3b] bg-[#294b3b] px-5 py-3 text-[12px] font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#294b3b]"
          >
            Contact Us
            <span className="text-base">↗</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[5px] border border-[#dedbd1] bg-[#faf9f6] transition-colors hover:border-[#294b3b] lg:hidden"
        >
          <span
            className={`h-[2px] w-5 bg-[#294b3b] transition-all duration-300 ${
              menuOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-[2px] w-5 bg-[#294b3b] transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-[2px] w-5 bg-[#294b3b] transition-all duration-300 ${
              menuOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`grid overflow-hidden bg-white transition-all duration-300 lg:hidden ${
          menuOpen
            ? "grid-rows-[1fr] border-t border-[#e8e5dc] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <nav className="mx-auto flex max-w-[1500px] flex-col px-5 pb-5 pt-2 sm:px-8">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className={`border-b border-[#efeee9] py-4 text-[14px] font-semibold transition-colors hover:text-[#294b3b] ${
                  index === 0 ? "text-[#294b3b]" : "text-[#626b64]"
                }`}
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={closeMenu}
              className="mt-4 flex items-center justify-center gap-3 bg-[#294b3b] py-4 text-[13px] font-bold text-white"
            >
              Contact School
              <span>↗</span>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
