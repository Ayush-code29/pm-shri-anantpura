
function About() {
  return (
    <section
      id="about"
      className="overflow-hidden bg-[#f7f6f1] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-20">

        {/* LEFT CONTENT */}
        <div className="w-full max-w-[610px]">

          {/* Section Label */}
          <div className="mb-5 flex items-center gap-3 sm:mb-7">
            <span className="h-[2px] w-8 shrink-0 bg-[#b58b50] sm:w-9" />

            <span className="text-[9px] font-bold uppercase tracking-[2.2px] text-[#9b7949] sm:text-[11px] sm:tracking-[2.8px]">
              Discover Our School
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-serif text-[clamp(34px,8vw,46px)] font-semibold leading-[1.17] tracking-[-0.7px] text-[#294b3b] sm:text-5xl lg:text-[54px]">
            A Foundation for
            <br />
            <span className="text-[#a47d45]">
              a Brighter Future.
            </span>
          </h2>

          {/* Introductory Text */}
          <p className="mt-6 text-[13px] font-semibold leading-[1.85] text-[#39483f] sm:mt-7 sm:text-[15px] sm:leading-7">
            Welcome to Government High School Anantpura, a place where
            education, values and opportunities come together.
          </p>

          <p className="mt-4 text-[12px] leading-[1.95] text-[#70766f] sm:mt-5 sm:text-[14px] sm:leading-[2]">
            Located in Anantpura, Tikamgarh, Madhya Pradesh, our school
            is committed to creating a supportive learning environment
            where every student gets the opportunity to learn, grow and
            discover their potential.
          </p>

          <p className="mt-3 text-[12px] leading-[1.95] text-[#70766f] sm:mt-4 sm:text-[14px] sm:leading-[2]">
            As a PM SHRI school, we aspire to encourage curiosity,
            strengthen foundational values and prepare students to face
            the opportunities and challenges of tomorrow with confidence.
          </p>

          {/* Divider */}
          <div className="my-6 h-px w-full max-w-[480px] bg-[#deddd4] sm:my-8" />

          {/* Commitment and CTA */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <p className="text-[9px] font-bold uppercase tracking-[1.8px] text-[#9b7949] sm:text-[10px] sm:tracking-[2px]">
                Our Commitment
              </p>

              <p className="mt-2 font-serif text-[17px] font-semibold text-[#294b3b] sm:text-[19px]">
                Learning. Growth. Possibilities.
              </p>
            </div>

            <a
              href="#academics"
              className="group inline-flex w-fit items-center gap-4 border-b border-[#294b3b] pb-2 text-[11px] font-bold text-[#294b3b] transition-colors hover:border-[#a47d45] hover:text-[#a47d45] sm:text-xs"
            >
              Explore Our School

              <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative mx-auto w-[calc(100%-10px)] max-w-[590px] lg:ml-auto">

          {/* Decorative Frame */}
          <div className="absolute -right-2 -top-2 h-full w-full border border-[#c9b58e] sm:-right-4 sm:-top-4" />

          {/* Main Image */}
          <div className="relative aspect-[4/3] overflow-hidden bg-[#e5e3da] sm:aspect-[4/3.5] lg:aspect-[4/4.25]">
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85"
              alt="Students learning in a classroom"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.035]"
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#14271d]/70 via-transparent to-transparent" />

            {/* Image Caption */}
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-7">
              <span className="text-[8px] font-bold uppercase tracking-[2px] text-[#e5c18c] sm:text-[9px] sm:tracking-[2.5px]">
                PM SHRI • ANANTPURA
              </span>

              <p className="mt-2 max-w-[350px] font-serif text-[19px] font-semibold leading-tight text-white sm:text-[25px]">
                Every student deserves the opportunity to shine.
              </p>
            </div>
          </div>

          {/* Image Location Label */}
          <div className="absolute -bottom-4 -left-2 bg-[#294b3b] px-4 py-3 shadow-lg sm:-bottom-5 sm:-left-5 sm:px-7 sm:py-4">
            <p className="text-[8px] font-bold uppercase tracking-[1.5px] text-[#d8bb8d] sm:text-[9px] sm:tracking-[2px]">
              Our School
            </p>

            <p className="mt-1 font-serif text-[14px] font-semibold text-white sm:text-[17px]">
              Anantpura, Tikamgarh
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
