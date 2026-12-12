
import { useEffect, useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

const galleryImages = [
  {
    title: "Campus Life",
    category: "Our School",
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1400&q=85",
    alt: "School campus and classroom environment",
  },
  {
    title: "Learning Together",
    category: "Classroom",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85",
    alt: "Students learning together in a classroom",
  },
  {
    title: "A World of Books",
    category: "Learning",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=85",
    alt: "Bookshelves in a library",
  },
  {
    title: "Discovering Science",
    category: "Activities",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=85",
    alt: "Scientific laboratory equipment",
  },
  {
    title: "Play & Progress",
    category: "Sports",
    image:
      "https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1000&q=85",
    alt: "Outdoor sports activity",
  },
  {
    title: "Creative Expression",
    category: "Creativity",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1000&q=85",
    alt: "Music and creative expression",
  },
  {
    title: "Ideas in Action",
    category: "Innovation",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=85",
    alt: "Hands-on innovation and practical work",
  },
  {
    title: "Moments to Remember",
    category: "School Memories",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=85",
    alt: "Students celebrating a school moment",
  },
];

function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeLightbox = () => setSelectedIndex(null);

  const showPrevious = () => {
    setSelectedIndex((current) =>
      current === 0 ? galleryImages.length - 1 : current - 1
    );
  };

  const showNext = () => {
    setSelectedIndex((current) =>
      current === galleryImages.length - 1 ? 0 : current + 1
    );
  };

  // Keyboard navigation and background scroll lock
  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  return (
    <>
      <section
        id="gallery"
        className="scroll-mt-24 bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

          {/* SECTION HEADING */}
          <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#a18454]">
                Glimpses of our school
              </p>

              <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#294b3b] sm:text-4xl lg:text-5xl">
                Moments & Memories
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#777b73]">
                A glimpse into the spaces, experiences and everyday
                moments that make school life meaningful.
              </p>
            </div>

            <p className="shrink-0 text-xs font-medium tracking-wide text-[#999990]">
              A COLLECTION OF 08 PHOTOGRAPHS
            </p>
          </div>

          {/* GALLERY GRID */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[190px] lg:grid-cols-4 lg:gap-5">
            {galleryImages.map((item, index) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View image: ${item.title}`}
                className={`
                  group relative block overflow-hidden bg-[#eeede7]
                  text-left outline-none
                  focus-visible:ring-2 focus-visible:ring-[#a18454]
                  focus-visible:ring-offset-4
                  ${index === 0 ? "col-span-2 aspect-[16/9] lg:row-span-2 lg:aspect-auto" : ""}
                  ${index === 7 ? "col-span-2 aspect-[16/9] lg:col-span-2 lg:aspect-auto" : ""}
                  ${index !== 0 && index !== 7 ? "aspect-[4/3] lg:aspect-auto" : ""}
                `}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                />

                {/* SUBTLE IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-100" />

                {/* IMAGE LABEL */}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                  <div>
                    <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/75 sm:text-[10px]">
                      {item.category}
                    </p>

                    <h3 className="font-serif text-lg leading-tight text-white sm:text-xl">
                      {item.title}
                    </h3>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#294b3b]">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </button>
            ))}
          </div>

          <p className="mt-6 text-center text-[10px] text-[#999990]">
            Photographs are temporary and will be replaced with actual school images.
          </p>
        </div>
      </section>

      {/* LIGHTBOX */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101713]/95 p-4 backdrop-blur-sm sm:p-8"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
        >
          <div
            className="relative flex w-full max-w-6xl flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            {/* TOP BAR */}
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#c6a875]">
                  {galleryImages[selectedIndex].category}
                </p>

                <h3 className="mt-1 font-serif text-xl text-white sm:text-2xl">
                  {galleryImages[selectedIndex].title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close image viewer"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-[#294b3b]"
              >
                <X size={20} />
              </button>
            </div>

            {/* IMAGE */}
            <div className="relative flex h-[55vh] min-h-[260px] max-h-[760px] items-center justify-center bg-black/30 sm:h-[70vh]">
              <img
                src={galleryImages[selectedIndex].image}
                alt={galleryImages[selectedIndex].alt}
                className="max-h-full max-w-full object-contain"
              />

              {/* PREVIOUS */}
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous image"
                className="absolute left-2 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-white hover:text-[#294b3b] sm:left-4 sm:h-12 sm:w-12"
              >
                <ChevronLeft size={24} />
              </button>

              {/* NEXT */}
              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="absolute right-2 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-white hover:text-[#294b3b] sm:right-4 sm:h-12 sm:w-12"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* BOTTOM BAR */}
            <div className="mt-4 flex items-center justify-between">
              <p className="text-xs text-white/60">
                Use arrow keys to navigate
              </p>

              <p className="text-xs font-semibold tracking-wider text-white">
                {String(selectedIndex + 1).padStart(2, "0")} / 08
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Gallery;
