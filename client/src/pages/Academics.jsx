
import { useState } from "react";

/* -----------------------------------------
   DUMMY DATA
   Replace this data with API data later.
------------------------------------------ */

const academicDetails = [
  {
    number: "01",
    title: "Classes I – V",
    subtitle: "Primary Stage",
    description:
      "Building strong foundations through engaging classroom learning and essential skills.",
  },
  {
    number: "02",
    title: "Classes VI – VIII",
    subtitle: "Middle Stage",
    description:
      "Encouraging curiosity, conceptual understanding and independent thinking.",
  },
  {
    number: "03",
    title: "Classes IX – X",
    subtitle: "Secondary Stage",
    description:
      "Strengthening subject knowledge and preparing students for board-level learning.",
  },
  {
    number: "04",
    title: "Classes XI – XII",
    subtitle: "Senior Secondary Stage",
    description:
      "Developing deeper subject knowledge and preparing students for future academic goals.",
  },
];

const subjects = [
  "Hindi",
  "English",
  "Physics",
  "Chemistry",
  "Mathematics",
  "Biology",
  "History",
  "Political Science",
  "Geography",
  "Economics",
  "Computer Science",
];

const documents = [
  {
    id: 1,
    title: "Academic Calendar",
    category: "Calendar",
    type: "PDF",
    year: "2026–27",
    description: "Annual academic calendar and important school dates.",
    size: "Demo file",
  },
  {
    id: 2,
    title: "Class X Syllabus",
    category: "Syllabus",
    type: "PDF",
    year: "2026–27",
    description: "Subject-wise syllabus for Class X.",
    size: "Demo file",
  },
  {
    id: 3,
    title: "Class XII Syllabus",
    category: "Syllabus",
    type: "PDF",
    year: "2026–27",
    description: "Subject-wise syllabus for Class XII.",
    size: "Demo file",
  },
  {
    id: 4,
    title: "Annual Examination Result",
    category: "Results",
    type: "PDF",
    year: "2025–26",
    description: "Annual examination result document.",
    size: "Demo file",
  },
  {
    id: 5,
    title: "Examination Schedule",
    category: "Examination",
    type: "PDF",
    year: "2026–27",
    description: "Examination timetable and schedule.",
    size: "Demo file",
  },
  {
    id: 6,
    title: "School Result Notice",
    category: "Results",
    type: "Image",
    year: "2025–26",
    description: "School examination result notice.",
    size: "Demo image",
  },
];

const toppers = [
  {
    id: 1,
    name: "Aarav Sharma",
    className: "Class X",
    percentage: "95.2%",
    year: "2025–26",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=85",
  },
  {
    id: 2,
    name: "Priya Verma",
    className: "Class XII",
    percentage: "94.6%",
    year: "2025–26",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=85",
  },
  {
    id: 3,
    name: "Rohan Patel",
    className: "Class X",
    percentage: "93.8%",
    year: "2025–26",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=85",
  },
  {
    id: 4,
    name: "Ananya Singh",
    className: "Class XII",
    percentage: "92.9%",
    year: "2025–26",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=85",
  },
];

const categories = [
  "All",
  "Results",
  "Syllabus",
  "Calendar",
  "Examination",
];

/* -----------------------------------------
   DOCUMENT PREVIEW MODAL
------------------------------------------ */

function DocumentModal({ document, onClose }) {
  if (!document) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#14271d]/70 p-4 backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="document-title"
        className="w-full max-w-[520px] bg-white p-5 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[9px] font-bold uppercase tracking-[2px] text-[#a47d45]">
              Academic Document
            </span>

            <h3
              id="document-title"
              className="mt-2 font-serif text-2xl font-semibold text-[#294b3b]"
            >
              {document.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#e7e5dd] text-xl text-[#294b3b] hover:bg-[#f7f6f1]"
          >
            ×
          </button>
        </div>

        <div className="mt-6 flex min-h-[190px] flex-col items-center justify-center border border-dashed border-[#d6d2c7] bg-[#f7f6f1] p-6 text-center">
          <div className="flex h-14 w-14 items-center justify-center bg-[#294b3b] text-white">
            <span className="text-sm font-bold">{document.type}</span>
          </div>

          <p className="mt-4 font-serif text-lg font-semibold text-[#294b3b]">
            {document.title}
          </p>

          <p className="mt-2 max-w-[280px] text-xs leading-6 text-[#777d75]">
            This is a demonstration preview. The actual PDF or image will be
            connected when the school's documents are uploaded.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#e8e5dc] pt-5">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[1.5px] text-[#99968c]">
              Category
            </p>
            <p className="mt-1 text-sm font-semibold text-[#294b3b]">
              {document.category}
            </p>
          </div>

          <div>
            <p className="text-[9px] font-bold uppercase tracking-[1.5px] text-[#99968c]">
              Academic Year
            </p>
            <p className="mt-1 text-sm font-semibold text-[#294b3b]">
              {document.year}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full bg-[#294b3b] py-3.5 text-xs font-bold text-white transition-colors hover:bg-[#1c382c]"
        >
          Close Preview
        </button>
      </div>
    </div>
  );
}

/* -----------------------------------------
   ACADEMIC PAGE
------------------------------------------ */

function Academics() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedDocument, setSelectedDocument] = useState(null);

  const filteredDocuments =
    activeCategory === "All"
      ? documents
      : documents.filter(
          (document) => document.category === activeCategory
        );

  return (
    <main className="min-h-screen overflow-hidden bg-white">
      {/* PAGE HERO */}
      <section className="relative isolate flex min-h-[340px] items-center overflow-hidden bg-[#203b2d] sm:min-h-[400px] lg:min-h-[450px]">
        <img
          src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2000&q=85"
          alt="Students learning in a classroom"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,34,24,0.92),rgba(20,39,29,0.72),rgba(20,39,29,0.32))]" />

        <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-10 lg:px-20">
          <div className="max-w-[700px]">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#c49a5a]" />
              <span className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#e5c18c]">
                Government Higher Secondary School
              </span>
            </div>

            <h1 className="font-serif text-[clamp(42px,8vw,68px)] font-semibold leading-[1.1] tracking-tight text-white">
              Academics &
              <br />
              <span className="text-[#e5c18c]">Learning.</span>
            </h1>

            <p className="mt-5 max-w-[540px] text-[13px] leading-7 text-white/85 sm:text-[15px]">
              Discover our academic structure, learning resources and the
              achievements of our students.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#academic-profile"
                className="bg-[#c49a5a] px-5 py-3.5 text-[11px] font-bold text-[#182c20] transition-colors hover:bg-[#d5ae75]"
              >
                Explore Academics →
              </a>

              <a
                href="#academic-documents"
                className="border border-white/60 px-5 py-3.5 text-[11px] font-bold text-white transition-colors hover:bg-white/10"
              >
                Academic Documents
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ACADEMIC PROFILE */}
      <section
        id="academic-profile"
        className="scroll-mt-24 bg-[#f7f6f1] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-20">
          <div className="max-w-[700px]">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#b58b50]" />
              <span className="text-[9px] font-bold uppercase tracking-[2.5px] text-[#9b7949] sm:text-[10px]">
                Academic Profile
              </span>
            </div>

            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#294b3b] sm:text-5xl">
              Learning at Every Stage.
            </h2>

            <p className="mt-5 text-[13px] leading-7 text-[#70766f] sm:text-[14px]">
              Our school provides Hindi-medium education from Class I to
              Class XII, supporting students through different stages of
              their academic journey.
            </p>
          </div>

          {/* Academic Highlights */}
          <div className="mt-9 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            <div className="border border-[#e2dfd5] bg-white p-4 sm:p-6">
              <p className="font-serif text-3xl font-semibold text-[#294b3b] sm:text-4xl">
                I – XII
              </p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[1.2px] text-[#777d75] sm:text-xs">
                Classes Offered
              </p>
            </div>

            <div className="border border-[#e2dfd5] bg-white p-4 sm:p-6">
              <p className="font-serif text-2xl font-semibold text-[#294b3b] sm:text-3xl">
                Hindi
              </p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[1.2px] text-[#777d75] sm:text-xs">
                Medium of Instruction
              </p>
            </div>

            <div className="col-span-2 border border-[#e2dfd5] bg-white p-4 sm:col-span-1 sm:p-6">
              <p className="font-serif text-2xl font-semibold text-[#294b3b] sm:text-3xl">
                PM SHRI
              </p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[1.2px] text-[#777d75] sm:text-xs">
                School Initiative
              </p>
            </div>
          </div>

          {/* Class Groups */}
          <div className="mt-14">
            <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="text-[9px] font-bold uppercase tracking-[2px] text-[#9b7949]">
                  Academic Stages
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#294b3b] sm:text-3xl">
                  Classes & Learning
                </h3>
              </div>

              <p className="max-w-[360px] text-xs leading-6 text-[#777d75]">
                An academic journey designed to support students at every
                stage of their schooling.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {academicDetails.map((item) => (
                <article
                  key={item.number}
                  className="group border border-[#e2dfd5] bg-white p-5 transition-colors duration-300 hover:border-[#b58b50] sm:p-6"
                >
                  <span className="text-[10px] font-bold tracking-[2px] text-[#b58b50]">
                    {item.number}
                  </span>

                  <h4 className="mt-5 font-serif text-[21px] font-semibold text-[#294b3b]">
                    {item.title}
                  </h4>

                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[1.5px] text-[#9b7949]">
                    {item.subtitle}
                  </p>

                  <p className="mt-4 text-[12px] leading-7 text-[#777d75]">
                    {item.description}
                  </p>

                  <div className="mt-6 h-[2px] w-9 bg-[#c49a5a] transition-all duration-300 group-hover:w-16" />
                </article>
              ))}
            </div>
          </div>

          {/* Class XI Subjects */}
          <div className="mt-14 grid gap-8 border-t border-[#dedbd1] pt-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <span className="text-[9px] font-bold uppercase tracking-[2px] text-[#9b7949]">
                Senior Secondary
              </span>

              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#294b3b] sm:text-3xl">
                Subjects Offered
              </h3>

              <p className="mt-4 text-[13px] leading-7 text-[#777d75]">
                An overview of subjects for senior secondary students.
                The final subject combinations will be updated according
                to the school's actual offerings.
              </p>
            </div>

            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[1.5px] text-[#777d75]">
                Class XI – Illustrative Subject List
              </p>

              <div className="flex flex-wrap gap-2">
                {subjects.map((subject) => (
                  <span
                    key={subject}
                    className="border border-[#dedbd1] bg-white px-3 py-2.5 text-[11px] font-medium text-[#45564b] sm:px-4 sm:text-xs"
                  >
                    {subject}
                  </span>
                ))}
              </div>

              <p className="mt-4 text-[10px] leading-5 text-[#99968c]">
                * Dummy subject list. Actual subjects and combinations
                will be confirmed by the school.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ACADEMIC DOCUMENTS */}
      <section
        id="academic-documents"
        className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-20">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[650px]">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#b58b50]" />
                <span className="text-[9px] font-bold uppercase tracking-[2.5px] text-[#9b7949]">
                  Downloads & Resources
                </span>
              </div>

              <h2 className="font-serif text-3xl font-semibold leading-tight text-[#294b3b] sm:text-5xl">
                Academic Documents.
              </h2>

              <p className="mt-4 text-[13px] leading-7 text-[#777d75] sm:text-[14px]">
                Access important academic information, examination
                schedules, results and school resources.
              </p>
            </div>

            <span className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#99968c]">
              {filteredDocuments.length} Documents
            </span>
          </div>

          {/* Category Filters */}
          <div className="mt-9 flex gap-2 overflow-x-auto pb-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 border px-4 py-2.5 text-[11px] font-semibold transition-colors ${
                  activeCategory === category
                    ? "border-[#294b3b] bg-[#294b3b] text-white"
                    : "border-[#e2dfd5] bg-white text-[#626b64] hover:border-[#294b3b] hover:text-[#294b3b]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Document Cards */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDocuments.map((document) => (
              <article
                key={document.id}
                className="flex flex-col border border-[#e8e5dc] bg-white p-5 transition-all duration-300 hover:border-[#c9b58e] hover:shadow-[0_8px_28px_rgba(35,55,43,0.06)] sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center bg-[#f2f0e9] text-[10px] font-bold text-[#294b3b]">
                    {document.type}
                  </div>

                  <span className="bg-[#f7f6f1] px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[1px] text-[#9b7949]">
                    {document.category}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-xl font-semibold text-[#294b3b]">
                  {document.title}
                </h3>

                <p className="mt-2 min-h-[44px] text-[12px] leading-6 text-[#777d75]">
                  {document.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#efeee9] pt-4">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[1px] text-[#99968c]">
                      {document.year}
                    </p>
                    <p className="mt-1 text-[10px] text-[#99968c]">
                      {document.size}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedDocument(document)}
                    className="border-b border-[#294b3b] pb-1 text-[11px] font-bold text-[#294b3b] transition-colors hover:border-[#a47d45] hover:text-[#a47d45]"
                  >
                    Preview →
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredDocuments.length === 0 && (
            <p className="py-12 text-center text-sm text-[#777d75]">
              No documents available in this category.
            </p>
          )}
        </div>
      </section>

      {/* TOPPERS - INFINITE CAROUSEL */}
      <section
        id="academic-toppers"
        className="scroll-mt-24 overflow-hidden bg-[#f7f6f1] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#b58b50]" />
                <span className="text-[9px] font-bold uppercase tracking-[2.5px] text-[#9b7949]">
                  Student Achievements
                </span>
              </div>

              <h2 className="font-serif text-3xl font-semibold text-[#294b3b] sm:text-5xl">
                Our Academic Achievers.
              </h2>

              <p className="mt-4 max-w-[550px] text-[13px] leading-7 text-[#777d75]">
                Celebrating the dedication, hard work and achievements
                of our students.
              </p>
            </div>

            <span className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#99968c]">
              Academic Year 2025–26
            </span>
          </div>
        </div>

        {/* Seamless marquee */}
        <div className="topper-marquee mt-10">
          <div className="topper-marquee-track">
            {[0, 1].map((group) => (
              <div
                key={group}
                className="topper-marquee-group"
                aria-hidden={group === 1}
              >
                {toppers.map((student, index) => (
                  <article
                    key={`${group}-${student.id}`}
                    tabIndex={group === 0 ? 0 : -1}
                    className="topper-marquee-card group overflow-hidden border border-[#e2dfd5] bg-white"
                  >
                    <div className="relative aspect-[4/4.4] overflow-hidden bg-[#e7e5dc]">
                      <img
                        src={student.image}
                        alt={group === 0 ? student.name : ""}
                        loading="lazy"
                        draggable="false"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />

                      <span className="absolute left-3 top-3 bg-[#294b3b] px-3 py-1.5 text-[9px] font-bold text-white sm:left-4 sm:top-4">
                        TOPPER #{index + 1}
                      </span>
                    </div>

                    <div className="p-4 sm:p-5">
                      <p className="text-[9px] font-bold uppercase tracking-[1.2px] text-[#a47d45]">
                        {student.className}
                      </p>

                      <h3 className="mt-2 font-serif text-lg font-semibold text-[#294b3b] sm:text-xl">
                        {student.name}
                      </h3>

                      <div className="mt-4 flex items-end justify-between border-t border-[#efeee9] pt-3">
                        <div>
                          <p className="text-[8px] font-bold uppercase tracking-[1px] text-[#99968c] sm:text-[9px]">
                            Percentage
                          </p>

                          <p className="mt-1 font-serif text-xl font-semibold text-[#294b3b] sm:text-2xl">
                            {student.percentage}
                          </p>
                        </div>

                        <span className="text-[9px] font-medium text-[#99968c] sm:text-[10px]">
                          {student.year}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-7 max-w-[1440px] px-5 sm:px-10 lg:px-20">
          <p className="text-[10px] leading-5 text-[#99968c]">
            * Student names, photographs and marks shown here are dummy
            examples and must be replaced with verified information and
            appropriate publication consent.
          </p>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#294b3b] py-12 sm:py-16">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-5 sm:px-10 lg:flex-row lg:items-center lg:px-20">
          <div>
            <span className="text-[9px] font-bold uppercase tracking-[2px] text-[#d8bb8d]">
              Government Higher Secondary School Anantpura
            </span>

            <h2 className="mt-3 font-serif text-2xl font-semibold text-white sm:text-3xl">
              Learning today, leading tomorrow.
            </h2>
          </div>

          <a
            href="/#home"
            className="inline-flex w-fit items-center gap-4 border border-white/50 px-5 py-3.5 text-[11px] font-bold text-white transition-colors hover:bg-white hover:text-[#294b3b]"
          >
            Back to Home
            <span>↑</span>
          </a>
        </div>
      </section>

      {/* Document Preview */}
      <DocumentModal
        document={selectedDocument}
        onClose={() => setSelectedDocument(null)}
      />
    </main>
  );
}

export default Academics;
