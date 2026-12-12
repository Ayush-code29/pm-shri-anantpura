
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  ArrowUp,
  GraduationCap,
  Navigation,
} from "lucide-react";

const SCHOOL = {
  location: "Anantpura, Tikamgarh, Madhya Pradesh, India",
  phone: "8120590412",
  email: "jageshwarprasadpal1986@gmail.com",
};

const mapSearch =
  "Anantpura, Tikamgarh, Madhya Pradesh, India";

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(mapSearch);

const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(mapSearch);

const embedMapUrl =
  "https://maps.google.com/maps?q=" +
  encodeURIComponent(mapSearch) +
  "&t=&z=14&ie=UTF8&iwloc=&output=embed";

function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSectionNavigation = (section) => {
    const scrollToSection = () => {
      document.getElementById(section)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    };

    if (location.pathname !== "/") {
      navigate("/");
      window.setTimeout(scrollToSection, 350);
    } else {
      scrollToSection();
    }
  };

  const goToTop = () => {
    if (location.pathname !== "/") {
      navigate("/");
      window.setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* DARK FOOTER */}
      <footer className="relative overflow-hidden bg-[#14231d] text-white">

        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-[#b99a62]/[0.07] blur-[100px]" />

        <div className="relative mx-auto max-w-[1400px] px-6 pb-8 pt-16 sm:px-10 lg:px-16 lg:pt-20">

          <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">

            {/* SCHOOL IDENTITY */}
            <div className="lg:col-span-5">

              <div className="flex items-center gap-4">

                <div className="flex h-[112px] w-[142px] shrink-0 items-center justify-center overflow-hidden">
                  <img
                    src="/navlogo.png"
                    alt="PM SHRI School Logo"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#c9ad7a]">
                    PM SHRI SCHOOL
                  </p>

                  <h2 className="mt-1 text-lg font-semibold leading-tight tracking-tight text-white sm:text-xl">
                    Government Higher
                    <br />
                    Secondary School
                  </h2>

                  <p className="mt-2 text-xs tracking-wider text-white/45">
                    ANANTPURA, TIKAMGARH (M.P.)
                  </p>
                </div>
              </div>

              <p className="mt-7 max-w-md text-sm leading-7 text-white/55">
                Empowering young minds through education, knowledge and
                opportunities. Building a brighter future with learning,
                discipline and dedication.
              </p>

              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact mt-6"
              >
                <MapPin size={17} />
                <span>{SCHOOL.location}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

            {/* EXPLORE */}
            <div className="lg:col-span-2">

              <h3 className="footer-heading">Explore</h3>

              <ul className="mt-6 space-y-4">

                <li>
                  <button onClick={goToTop} className="footer-link">
                    Home
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => handleSectionNavigation("about")}
                    className="footer-link"
                  >
                    About Us
                  </button>
                </li>

                <li>
                  <Link to="/academics" className="footer-link">
                    Academics
                  </Link>
                </li>

                <li>
                  <button
                    onClick={() => handleSectionNavigation("facilities")}
                    className="footer-link"
                  >
                    Facilities
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => handleSectionNavigation("gallery")}
                    className="footer-link"
                  >
                    Gallery
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => handleSectionNavigation("our-staff")}
                    className="footer-link"
                  >
                    Our Staff
                  </button>
                </li>

              </ul>
            </div>

            {/* CONTACT OPTIONS */}
            <div className="lg:col-span-3">

              <h3 className="footer-heading">Get in Touch</h3>

              <p className="mt-6 max-w-xs text-sm leading-7 text-white/50">
                Have questions or need information? Connect with
                Government Higher Secondary School Anantpura.
              </p>

              <div className="mt-7 space-y-4">

                {/* CALL */}
                <a
                  href={`tel:${SCHOOL.phone}`}
                  className="footer-action-card"
                  aria-label={`Call ${SCHOOL.phone}`}
                >
                  <span className="footer-action-icon">
                    <Phone size={19} />
                  </span>

                  <span className="flex-1">
                    <span className="block text-xs text-white/45">
                      Give us a call
                    </span>
                    <span className="mt-1 block text-sm font-semibold">
                      {SCHOOL.phone}
                    </span>
                  </span>

                  <ArrowUpRight size={16} />
                </a>

                {/* EMAIL */}
                <a
                  href={`mailto:${SCHOOL.email}`}
                  className="footer-action-card"
                  aria-label={`Email ${SCHOOL.email}`}
                >
                  <span className="footer-action-icon">
                    <Mail size={19} />
                  </span>

                  <span className="flex-1 min-w-0">
                    <span className="block text-xs text-white/45">
                      Send us an email
                    </span>
                    <span className="mt-1 block break-all text-sm font-semibold">
                      {SCHOOL.email}
                    </span>
                  </span>

                  <ArrowUpRight size={16} />
                </a>

              </div>
            </div>

            {/* BACK TO TOP */}
            <div className="lg:col-span-2 lg:flex lg:justify-end">

              <button
                onClick={goToTop}
                aria-label="Back to top"
                className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-all duration-300 hover:border-[#c9ad7a]/60 hover:bg-[#c9ad7a] hover:text-[#14231d]"
              >
                <ArrowUp
                  size={19}
                  className="transition-transform duration-300 group-hover:-translate-y-1"
                />
              </button>

            </div>
          </div>

          {/* COPYRIGHT */}
          <div className="flex flex-col gap-3 py-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">

            <p>
              © {new Date().getFullYear()} Government Higher Secondary School,
              Anantpura. All rights reserved.
            </p>

            <p className="flex items-center gap-2">
              <GraduationCap size={15} />
              Learning Today, Leading Tomorrow.
            </p>

          </div>
        </div>

        {/* SCHOOL NAME */}
        <div className="footer-school-name">
          HIGHER SECONDARY SCHOOL ANANTPURA
        </div>
      </footer>

      {/* FULL-WIDTH LOCATION MAP */}
      <section
        id="school-location"
        className="relative w-full bg-[#e9eee8]"
      >

        <div className="relative h-[70vh] min-h-[420px] max-h-[760px] w-full overflow-hidden sm:h-[75vh] lg:h-[85vh]">

          <iframe
            title="Anantpura Tikamgarh location map"
            src={embedMapUrl}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />

          {/* Map overlay label */}
          <div className="pointer-events-none absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-auto">

            <div className="pointer-events-auto max-w-sm rounded-2xl border border-white/60 bg-white/95 p-5 shadow-xl backdrop-blur-md">

              <div className="flex items-start gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9eee8] text-[#315b43]">
                  <MapPin size={21} />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9b8050]">
                    Find Our School
                  </p>

                  <h3 className="mt-1 text-base font-semibold text-[#192c23]">
                    Anantpura, Tikamgarh
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-[#778078]">
                    Madhya Pradesh, India
                  </p>
                </div>
              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#244c37] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#183b29]"
              >
                <Navigation size={16} />
                Get Directions
                <ArrowUpRight size={15} />
              </a>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Footer;
