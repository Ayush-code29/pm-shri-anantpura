
const principal = {
  name: "Principal Name",
  designation: "Principal",
  photo: "https://i.pravatar.cc/600?img=12",
};

const staffRows = [
  [
    {
      name: "Staff Member 01",
      designation: "PGT - Mathematics",
      photo: "https://i.pravatar.cc/600?img=47",
    },
    {
      name: "Staff Member 02",
      designation: "PGT - Physics",
      photo: "https://i.pravatar.cc/600?img=48",
    },
    {
      name: "Staff Member 03",
      designation: "PGT - Chemistry",
      photo: "https://i.pravatar.cc/600?img=49",
    },
    {
      name: "Staff Member 04",
      designation: "PGT - Biology",
      photo: "https://i.pravatar.cc/600?img=50",
    },
    {
      name: "Staff Member 05",
      designation: "TGT - English",
      photo: "https://i.pravatar.cc/600?img=51",
    },
    {
      name: "Staff Member 06",
      designation: "TGT - Hindi",
      photo: "https://i.pravatar.cc/600?img=52",
    },
    {
      name: "Staff Member 07",
      designation: "TGT - Social Science",
      photo: "https://i.pravatar.cc/600?img=53",
    },
  ],
  [
    {
      name: "Staff Member 08",
      designation: "TGT - Sanskrit",
      photo: "https://i.pravatar.cc/600?img=54",
    },
    {
      name: "Staff Member 09",
      designation: "Computer Instructor",
      photo: "https://i.pravatar.cc/600?img=55",
    },
    {
      name: "Staff Member 10",
      designation: "Physical Education",
      photo: "https://i.pravatar.cc/600?img=56",
    },
    {
      name: "Staff Member 11",
      designation: "Art & Craft Teacher",
      photo: "https://i.pravatar.cc/600?img=57",
    },
    {
      name: "Staff Member 12",
      designation: "Music Teacher",
      photo: "https://i.pravatar.cc/600?img=58",
    },
    {
      name: "Staff Member 13",
      designation: "Primary Teacher",
      photo: "https://i.pravatar.cc/600?img=59",
    },
    {
      name: "Staff Member 14",
      designation: "Office Staff",
      photo: "https://i.pravatar.cc/600?img=60",
    },
  ],
];

function StaffCard({ member }) {
  return (
    <article className="staff-card group w-[205px] shrink-0 overflow-hidden border border-[#e9e6dd] bg-white sm:w-[225px]">
      <div className="aspect-[4/4.2] overflow-hidden bg-[#eeece5]">
        <img
          src={member.photo}
          alt={`Portrait of ${member.name}`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>

      <div className="min-h-[92px] px-4 py-4 text-center">
        <h3 className="font-serif text-[17px] font-semibold leading-snug text-[#294b3b]">
          {member.name}
        </h3>

        <p className="mt-2 text-[10px] font-semibold uppercase leading-relaxed tracking-[0.12em] text-[#9a8055]">
          {member.designation}
        </p>
      </div>
    </article>
  );
}

function StaffMarquee({ members, direction, label }) {
  const repeatedMembers = [...members, ...members];

  return (
    <div
      className="staff-marquee overflow-hidden"
      aria-label={label}
    >
      <div
        className={`staff-marquee-track ${
          direction === "right"
            ? "staff-marquee-right"
            : "staff-marquee-left"
        }`}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5"
            aria-hidden={copy === 1}
          >
            {members.map((member, index) => (
              <StaffCard
                key={`${copy}-${member.name}-${index}`}
                member={member}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function OurStaff() {
  return (
    <section
      id="our-staff"
      className="scroll-mt-24 overflow-hidden bg-[#f8f7f3] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADING */}
        <div className="mb-12 text-center sm:mb-14">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#a18454]">
            The people behind every achievement
          </p>

          <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#294b3b] sm:text-4xl lg:text-5xl">
            Meet Our Staff
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#777b73] sm:text-base">
            Dedicated educators and staff members who guide,
            encourage and support our students every day.
          </p>
        </div>

        {/* PRINCIPAL */}
        <div className="mb-14 flex justify-center sm:mb-16">
          <article className="w-[230px] overflow-hidden border border-[#ded9cc] bg-white p-2 shadow-[0_8px_30px_rgba(41,75,59,0.07)] sm:w-[260px]">
            <div className="aspect-[4/4.2] overflow-hidden bg-[#eeece5]">
              <img
                src={principal.photo}
                alt={`Portrait of ${principal.name}`}
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="px-3 py-5 text-center">
              <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#a18454]">
                School Leadership
              </p>

              <h3 className="font-serif text-2xl font-semibold text-[#294b3b]">
                {principal.name}
              </h3>

              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#777b73]">
                {principal.designation}
              </p>
            </div>
          </article>
        </div>

        {/* STAFF LABEL */}
        <div className="mb-6 flex items-center gap-4">
          <span className="h-px flex-1 bg-[#dedbd1]" />
          <p className="shrink-0 text-[10px] font-bold uppercase tracking-[0.22em] text-[#a18454]">
            Our Teaching & Support Team
          </p>
          <span className="h-px flex-1 bg-[#dedbd1]" />
        </div>
      </div>

      {/* FIRST ROW: RIGHT TO LEFT */}
      <div className="mb-5">
        <StaffMarquee
          members={staffRows[0]}
          direction="left"
          label="Staff members row one"
        />
      </div>

      {/* SECOND ROW: LEFT TO RIGHT */}
      <div>
        <StaffMarquee
          members={staffRows[1]}
          direction="right"
          label="Staff members row two"
        />
      </div>

      <div className="mx-auto mt-10 max-w-[1400px] px-5 text-center sm:px-8 lg:px-12">
        <p className="text-[10px] leading-5 text-[#999990]">
          Staff photographs, names and designations are temporary sample content.
        </p>
      </div>
    </section>
  );
}

export default OurStaff;
