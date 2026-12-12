
import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", section: "home", path: "/" },
  { name: "About Us", section: "about", path: "/" },
  { name: "Academics", section: "academics", path: "/academics" },
  { name: "Our-Staff", section: "our-staff", path: "/" },
  { name: "Gallery", section: "gallery", path: "/" },
];

const SECTION_IDS = ["about", "our-staff", "gallery", "contact"];

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const closeMenu = () => setIsMenuOpen(false);

  // Scroll to homepage sections
  const scrollToSection = useCallback((section) => {
    if (section === "home") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    const element = document.getElementById(section);

    if (!element) return;

    const navbarOffset = 105;

    const elementPosition =
      element.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: Math.max(0, elementPosition - navbarOffset),
      behavior: "smooth",
    });
  }, []);

  // Handle navigation
  const handleNavigation = (event, link) => {
    event.preventDefault();
    closeMenu();

    // Academics is a separate page
    if (link.section === "academics") {
      if (location.pathname !== "/academics") {
        navigate("/academics");
      }

      return;
    }

    // Remaining links belong to homepage
    if (location.pathname !== "/") {
      navigate("/");

      window.setTimeout(() => {
        scrollToSection(link.section);
      }, 250);
    } else {
      scrollToSection(link.section);
    }
  };

  // Active section detection
  const updateActiveSection = useCallback(() => {
    if (location.pathname === "/academics") {
      setActiveSection("academics");
      return;
    }

    if (location.pathname !== "/") {
      setActiveSection("");
      return;
    }

    const scrollPosition = window.scrollY;

    if (scrollPosition < 100) {
      setActiveSection("home");
      return;
    }

    let currentSection = "home";
    const activationOffset = 170;

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);

      if (!element) return;

      const sectionTop =
        element.getBoundingClientRect().top + window.scrollY;

      if (scrollPosition + activationOffset >= sectionTop) {
        currentSection = id;
      }
    });

    setActiveSection(currentSection);
  }, [location.pathname]);

  // Scroll and resize listeners
  useEffect(() => {
    updateActiveSection();

    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        updateActiveSection();
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [updateActiveSection]);

  // Update navigation after route changes
  useEffect(() => {
    closeMenu();

    if (location.pathname === "/academics") {
      setActiveSection("academics");
    } else if (location.pathname === "/") {
      const timer = window.setTimeout(updateActiveSection, 200);

      return () => window.clearTimeout(timer);
    } else {
      setActiveSection("");
    }
  }, [location.pathname, updateActiveSection]);

  const isActive = (section) => activeSection === section;

  return (
    <header className="relative z-50 w-full border-b border-[#eae9e4] bg-white">
      <div className="mx-auto flex min-h-[100px] max-w-[1600px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">

        {/* SCHOOL BRANDING */}
        <Link
          to="/"
          onClick={(event) =>
            handleNavigation(event, { section: "home" })
          }
          className="flex min-w-0 items-center gap-4 sm:gap-5"
          aria-label="Government Higher Secondary School Anantpura Home"
        >
          <div className="flex h-[66px] w-[90px] shrink-0 items-center justify-center border-r border-[#e8e5dd] pr-4 sm:h-[78px] sm:w-[110px]">
            <img
              src="/navlogo.png"
              alt="PM SHRI School Logo"
              className="max-h-[82px] max-w-[98px] object-contain sm:max-h-[70px]"
            />
          </div>

          <div className="min-w-0">
            <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.28em] text-[#a58b60] sm:text-[11px]">
              PM SHRI SCHOOL
            </p>

            <h1 className="font-serif text-[16px] font-bold leading-tight text-[#294b3b] sm:text-[22px] lg:text-[28px]">
              Government Higher Secondary School
            </h1>

            <p className="mt-1 text-[9px] font-semibold tracking-[0.13em] text-[#888b85] sm:text-[11px] sm:tracking-[0.18em]">
              ANANTPURA, TIKAMGARH (M.P.)
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-7 lg:flex xl:gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={(event) => handleNavigation(event, link)}
              className={`
                group relative flex items-center py-3
                text-[14px] font-semibold tracking-[0.01em]
                transition-colors duration-300
                ${
                  isActive(link.section)
                    ? "text-[#294b3b]"
                    : "text-[#686d69] hover:text-[#294b3b]"
                }
              `}
              aria-current={isActive(link.section) ? "page" : undefined}
            >
              {link.name}

              <span
                className={`
                  absolute bottom-0 left-0 h-[2px] w-full
                  origin-left bg-[#b58b50]
                  transition-transform duration-300 ease-out
                  ${
                    isActive(link.section)
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }
                `}
              />
            </Link>
          ))}

          {/* CONTACT BUTTON */}
          <Link
            to="/"
            onClick={(event) =>
              handleNavigation(event, { section: "contact" })
            }
            className="ml-1 inline-flex items-center gap-3 bg-[#294b3b] px-6 py-5 text-[13px] font-bold text-white transition-all duration-300 hover:bg-[#203c30] hover:shadow-lg hover:shadow-[#294b3b]/15"
          >
            Contact Us
            <ArrowUpRight size={17} strokeWidth={2.5} />
          </Link>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((previous) => !previous)}
          className="flex h-11 w-11 shrink-0 items-center justify-center text-[#294b3b] transition-colors hover:bg-[#f5f4ef] lg:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`
          absolute left-0 top-full w-full overflow-hidden
          border-t border-[#eae9e4] bg-white shadow-lg
          transition-all duration-300 ease-in-out lg:hidden
          ${
            isMenuOpen
              ? "visible max-h-[420px] opacity-100"
              : "invisible max-h-0 opacity-0"
          }
        `}
      >
        <nav className="flex flex-col px-6 py-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={(event) => handleNavigation(event, link)}
              className={`
                flex items-center justify-between
                border-b border-[#eeede8] py-4
                text-sm font-semibold transition-colors duration-300
                ${
                  isActive(link.section)
                    ? "text-[#294b3b]"
                    : "text-[#686d69] hover:text-[#294b3b]"
                }
              `}
              aria-current={isActive(link.section) ? "page" : undefined}
            >
              {link.name}

              <span
                className={`
                  h-1.5 w-1.5 rounded-full
                  transition-all duration-300
                  ${
                    isActive(link.section)
                      ? "scale-100 bg-[#b58b50]"
                      : "scale-0 bg-transparent"
                  }
                `}
              />
            </Link>
          ))}

          {/* MOBILE CONTACT BUTTON */}
          <Link
            to="/"
            onClick={(event) =>
              handleNavigation(event, { section: "contact" })
            }
            className="mt-5 flex items-center justify-center gap-3 bg-[#294b3b] px-5 py-4 text-sm font-bold text-white transition-colors duration-300 hover:bg-[#203c30]"
          >
            Contact Us
            <ArrowUpRight size={17} />
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
