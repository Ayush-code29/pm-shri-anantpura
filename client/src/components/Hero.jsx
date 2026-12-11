
import { useEffect, useState } from "react";

const heroSlides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=2000&q=85",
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
      className="relative isolate flex min-h-[620px] h-[calc(100svh-82px)] max-h-[760px] items-center overflow-hidden bg-[#24372c] sm:min-h-[650px]"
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
            alt="School and learning environment"
            className={`h-full w-full object-cover ${
              activeSlide === index ? "scale-100" : "scale-[1.04]"
            } transition-transform duration-[6000ms]`}
          />
        </div>
      ))}

      {/* Image Overlay */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(14,30,22,0.88)_0%,rgba(20,39,29,0.72)_43%,rgba(21,35,27,0.25)_100%)]" />

      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(13,27,20,0.42)_0%,transparent_40%)]" />

      {/* Hero Content */}
      <div className="mx-auto w-full max-w-[1440px] px-6 pb-20 sm:px-10 lg:px-[10%]">
        <div
          key={slide.id}
          className="max-w-[680px] animate-[heroReveal_0.8s_ease_both] text-white"
        >
          <div className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[3px] text-[#e5c18c] sm:text-xs">
            <span className="h-[2px] w-9 bg-[#c49a5a]" />
            {slide.eyebrow}
          </div>

          <h1 className="mb-6 font-serif text-[43px] font-semibold leading-[1.13] tracking-tight sm:text-5xl md:text-6xl lg:text-[70px]">
            {slide.title}
          </h1>

          <p className="mb-9 max-w-[540px] text-[13px] leading-8 text-white/85 sm:text-[15px]">
            {slide.description}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={slide.primaryLink}
              className="inline-flex min-h-[50px] items-center gap-5 bg-[#c49a5a] px-5 text-xs font-bold text-[#182c20] transition-all duration-300 hover:-translate-y-1 hover:bg-[#d5ae75]"
            >
              {slide.primary}
              <span className="text-lg">→</span>
            </a>

            <a
              href={slide.secondaryLink}
              className="inline-flex min-h-[50px] items-center border border-white/60 px-5 text-xs font-bold text-white transition-all duration-300 hover:bg-white/15 hover:border-white"
            >
              {slide.secondary}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="absolute bottom-0 left-0 flex min-h-[78px] w-full items-center justify-between border-t border-white/20 px-6 sm:px-10 lg:px-[10%]">

        <div className="hidden items-center gap-3 text-[10px] font-bold tracking-[1.5px] text-white/80 md:flex">
          <span className="h-px w-7 bg-[#c49a5a]" />
          GOVERNMENT HIGHER SECONDARY SCHOOL, ANANTPURA
        </div>

        <div className="ml-auto flex items-center gap-4 sm:gap-6">
          <span className="text-xs font-bold text-white">
            0{activeSlide + 1}
            <span className="mx-1 text-white/50">/</span>
            0{heroSlides.length}
          </span>

          {/* Indicators */}
          <div className="flex items-center gap-2">
            {heroSlides.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={activeSlide === index ? "true" : undefined}
                className={`h-[3px] transition-all duration-300 ${
                  activeSlide === index
                    ? "w-9 bg-[#c49a5a]"
                    : "w-5 bg-white/45 hover:bg-white"
                }`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous slide"
              className="flex h-9 w-9 items-center justify-center border border-white/50 text-lg text-white transition-colors hover:border-white hover:bg-white hover:text-[#294b3b]"
            >
              ←
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-9 w-9 items-center justify-center border border-white/50 text-lg text-white transition-colors hover:border-white hover:bg-white hover:text-[#294b3b]"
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
