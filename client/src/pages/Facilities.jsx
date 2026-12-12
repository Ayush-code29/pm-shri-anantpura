
import {
  Trophy,
  BookOpen,
  FlaskConical,
  Monitor,
  Presentation,
  Music2,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";

const facilities = [
  {
    title: "Sports & Playground",
    description: "Space for sports, fitness and outdoor activities.",
    image:
      "https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=700&q=80",
    icon: Trophy,
  },
  {
    title: "Library",
    description: "A place to read, explore and discover knowledge.",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=700&q=80",
    icon: BookOpen,
  },
  {
    title: "Science Laboratory",
    description: "Encouraging practical learning and experimentation.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=700&q=80",
    icon: FlaskConical,
  },
  {
    title: "ICT Laboratory",
    description: "Developing essential computer and digital skills.",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=700&q=80",
    icon: Monitor,
  },
  {
    title: "Smart Classrooms",
    description: "Technology-supported teaching and learning.",
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=700&q=80",
    icon: Presentation,
  },
  {
    title: "Music Classroom",
    description: "A space for creativity and musical expression.",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=700&q=80",
    icon: Music2,
  },
  {
    title: "Atal Tinkering Lab",
    description: "Promoting innovation, ideas and creative thinking.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=700&q=80",
    icon: Lightbulb,
  },
  {
    title: "Security Cameras",
    description: "Supporting a safer school campus environment.",
    image:
      "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=700&q=80",
    icon: ShieldCheck,
  },
];

function Facilities() {
  return (
    <section
      id="facilities"
      className="scroll-mt-24 bg-[#f8f7f3] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADING */}
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#a18454]">
            Our Campus
          </p>

          <h2 className="font-serif text-3xl font-semibold text-[#294b3b] sm:text-4xl lg:text-5xl">
            School Facilities
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#777b73] sm:text-base">
            A supportive environment with spaces that encourage
            learning, creativity, innovation and overall development.
          </p>
        </div>

        {/* FACILITIES GRID */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
          {facilities.map((facility) => {
            const Icon = facility.icon;

            return (
              <article key={facility.title} className="group">
                {/* IMAGE */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#e9e7df]">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* CONTENT */}
                <div className="pt-4">
                  <div className="flex items-center gap-2">
                    <Icon
                      size={16}
                      strokeWidth={1.8}
                      className="shrink-0 text-[#a18454]"
                    />

                    <h3 className="font-serif text-xl font-semibold text-[#294b3b]">
                      {facility.title}
                    </h3>
                  </div>

                  <p className="mt-2 text-[13px] leading-6 text-[#777b73]">
                    {facility.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* IMAGE NOTE */}
        <p className="mt-10 text-center text-[10px] text-[#999990]">
          Images are temporary and will be replaced with actual school photographs.
        </p>
      </div>
    </section>
  );
}

export default Facilities;
