
import { useEffect, useState } from "react";

const heroSlides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=2000&q=85",
    mobilePosition: "center",
    eyebrow: "PM SHRI SCHOOL",
    title: "A Place Where Young Minds Grow.",
    description:
      "Building knowledge, nurturing creativity and inspiring students to shape a brighter tomorrow.",
    primary: "Discover Our School",
    primaryLink: "#about",
    secondary: "Explore Academics",
    secondaryLink: "#academics",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2000&q=85",
    mobilePosition: "center",
    eyebrow: "LEARNING WITH PURPOSE",
    title: "Education That Inspires Every Student.",
    description:
      "Creating an environment where curiosity, confidence and learning go hand in hand.",
    primary: "Our Facilities",
    primaryLink: "#facilities",
    secondary: "Know More",
    secondaryLink: "#about",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=2000&q=85",
    mobilePosition: "center",
    eyebrow: "OUR SCHOOL, OUR PRIDE",
    title: "Together Towards A Brighter Future.",
    description:
      "Empowering the next generation through education, values and opportunities.",
    primary: "Explore Our School",
    primaryLink: "#about",
    secondary: "View Gallery",
    secondaryLink: "#gallery",
  },
];

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const previousSlide = () => {
    setActiveSlide((current) =>
      current === 0 ? heroSlides.length - 1 : current - 1
    );
  };

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  };

  const slide = heroSlides[activeSlide];

  return (
    <section
      id="home"
      className="relative isolate flex h-[min(720px,calc(100svh-76px))] min-h-[570px] items-center overflow-hidden bg-[#24372c] sm:min-h-[620px] lg:h-[min(760px,calc(100svh-100px))] lg:min-h-[620px]"
    >
      {/* Background Images */}
      {heroSlides.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 -z-20 transition-opacity duration-1000 ${
            activeSlide === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={item.image}
            alt="Students and school learning environment"
            className="h-full w-full object-cover"
            style={{ objectPosition: item.mobilePosition }}
          />
        </div>
      ))}

      {/* Image Overlay */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(14,30,22,0.89)_0%,rgba(20,39,29,0.74)_48%,rgba(21,35,27,0.32)_100%)]" />

      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(13,27,20,0.55)_0%,transparent_45%)]" />

      {/* Hero Content */}
      <div className="mx-auto w-full max-w-[1500px] px-5 pb-20 pt-8 sm:px-10 sm:pb-24 lg:px-20 lg:pb-20 lg:pt-0">
        <div
          key={slide.id}
          className="max-w-[680px] animate-[heroReveal_0.8s_ease_both] text-white"
        >
          <div className="mb-5 flex items-center gap-3 text-[9px] font-bold tracking-[2.4px] text-[#e5c18c] sm:mb-6 sm:text-[11px] sm:tracking-[3px]">
            <span className="h-[2px] w-7 shrink-0 bg-[#c49a5a] sm:w-9" />
            {slide.eyebrow}
          </div>

          <h1 className="mb-5 max-w-[580px] font-serif text-[clamp(38px,9vw,48px)] font-semibold leading-[1.12] tracking-[-0.7px] sm:mb-6 sm:text-6xl lg:text-[70px]">
            {slide.title}
          </h1>

          <p className="mb-7 max-w-[480px] text-[12px] leading-[1.9] text-white/85 sm:mb-9 sm:text-[14px] lg:text-[15px]">
            {slide.description}
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <a
              href={slide.primaryLink}
              className="inline-flex min-h-[46px] items-center gap-3 bg-[#c49a5a] px-3.5 text-[10px] font-bold text-[#182c20] transition-all duration-300 hover:-translate-y-1 hover:bg-[#d5ae75] sm:min-h-[51px] sm:gap-5 sm:px-5 sm:text-xs"
            >
              {slide.primary}
              <span className="text-base sm:text-lg">→</span>
            </a>

            <a
              href={slide.secondaryLink}
              className="inline-flex min-h-[46px] items-center border border-white/60 px-3.5 text-[10px] font-bold text-white transition-all duration-300 hover:border-white hover:bg-white/15 sm:min-h-[51px] sm:px-5 sm:text-xs"
            >
              {slide.secondary}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 flex min-h-[68px] w-full items-center justify-between border-t border-white/20 px-5 sm:min-h-[78px] sm:px-10 lg:px-20">

        <div className="hidden items-center gap-3 text-[10px] font-bold tracking-[1.5px] text-white/80 md:flex">
          <span className="h-px w-7 bg-[#c49a5a]" />
          GOVERNMENT HIGHER SECONDARY SCHOOL, ANANTPURA
        </div>

        <div className="ml-auto flex w-full items-center justify-end gap-3 sm:gap-6">
          <span className="shrink-0 text-[11px] font-bold text-white sm:text-xs">
            0{activeSlide + 1}
            <span className="mx-1 text-white/50">/</span>
            0{heroSlides.length}
          </span>

          {/* Indicators */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {heroSlides.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={activeSlide === index ? "true" : undefined}
                className={`h-[3px] transition-all duration-300 ${
                  activeSlide === index
                    ? "w-7 bg-[#c49a5a] sm:w-9"
                    : "w-3.5 bg-white/45 hover:bg-white sm:w-5"
                }`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="flex shrink-0 gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous slide"
              className="flex h-8 w-8 items-center justify-center border border-white/50 text-base text-white transition-colors hover:border-white hover:bg-white hover:text-[#294b3b] sm:h-9 sm:w-9 sm:text-lg"
            >
              ←
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-8 w-8 items-center justify-center border border-white/50 text-base text-white transition-colors hover:border-white hover:bg-white hover:text-[#294b3b] sm:h-9 sm:w-9 sm:text-lg"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
