
import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock3,
  ArrowUpRight,
  Send,
  MessageSquare,
  GraduationCap,
  CheckCircle2,
} from "lucide-react";

const SCHOOL_CONTACT = {
  name: "Government Higher Secondary School Anantpura",
  address: "Anantpura, Tikamgarh, Madhya Pradesh, India",
  phone: "", // Add official phone number
  email: "", // Add official school email
  workingHours: "", // Add confirmed school timings
};

const mapQuery = encodeURIComponent(
  "Government Higher Secondary School Anantpura, Tikamgarh, Madhya Pradesh"
);

const mapUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");

  const updateField = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setNotice("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (form.phone && !/^[0-9+\-\s()]{7,16}$/.test(form.phone)) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (!form.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    if (form.message.trim().length < 10) {
      newErrors.message = "Message should contain at least 10 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (!SCHOOL_CONTACT.email) {
      setNotice(
        "The school's official email address has not been configured yet. Please contact the school directly."
      );
      return;
    }

    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || "Not provided"}\n\nMessage:\n${form.message}`
    );

    window.location.href =
      `mailto:${SCHOOL_CONTACT.email}?subject=${subject}&body=${body}`;
  };

  const inputClass = (field) =>
    `contact-input ${errors[field] ? "contact-input-error" : ""}`;

  return (
    <main className="min-h-screen bg-[#f8f9f6] pt-24 sm:pt-28">

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#14231d] px-6 py-20 text-white sm:px-10 lg:py-28">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#c9ad7a]/10 blur-[100px]" />

        <div className="relative mx-auto max-w-[1200px]">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#c9ad7a]" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d4bb8e]">
              We're here to help
            </span>
          </div>

          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-7xl">
            Let's start a
            <span className="block text-[#d4bb8e]">conversation.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
            Have a question about our school, admissions or academics?
            We'd be happy to hear from you. Reach out to us using the
            details below.
          </p>
        </div>
      </section>

      {/* Contact information + form */}
      <section className="px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          {/* Contact details */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b8050]">
              Contact Information
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#192c23] sm:text-4xl">
              Get in touch
              <br />
              with our school.
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#68736c]">
              Whether you are a parent, student or visitor, you can
              reach out to the school for information and assistance.
            </p>

            <div className="mt-10 space-y-7">

              {/* Address */}
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e9eee8] text-[#315b43]">
                  <MapPin size={21} />
                </div>

                <div>
                  <h3 className="font-semibold text-[#192c23]">
                    Our Location
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#68736c]">
                    {SCHOOL_CONTACT.address}
                  </p>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[#315b43] hover:text-[#9b8050]"
                  >
                    Get Directions <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>

              {/* Phone */}
              {SCHOOL_CONTACT.phone && (
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e9eee8] text-[#315b43]">
                    <Phone size={20} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#192c23]">
                      Phone Number
                    </h3>
                    <a
                      href={`tel:${SCHOOL_CONTACT.phone}`}
                      className="mt-2 block text-sm text-[#68736c] hover:text-[#315b43]"
                    >
                      {SCHOOL_CONTACT.phone}
                    </a>
                  </div>
                </div>
              )}

              {/* Email */}
              {SCHOOL_CONTACT.email && (
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e9eee8] text-[#315b43]">
                    <Mail size={20} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#192c23]">
                      Email Address
                    </h3>
                    <a
                      href={`mailto:${SCHOOL_CONTACT.email}`}
                      className="mt-2 block break-all text-sm text-[#68736c] hover:text-[#315b43]"
                    >
                      {SCHOOL_CONTACT.email}
                    </a>
                  </div>
                </div>
              )}

              {/* Working hours */}
              {SCHOOL_CONTACT.workingHours && (
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e9eee8] text-[#315b43]">
                    <Clock3 size={20} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#192c23]">
                      School Hours
                    </h3>
                    <p className="mt-2 text-sm text-[#68736c]">
                      {SCHOOL_CONTACT.workingHours}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Small note */}
            <div className="mt-12 rounded-2xl border border-[#e3e9e2] bg-white p-5">
              <div className="flex items-center gap-3">
                <GraduationCap className="text-[#315b43]" size={23} />
                <p className="font-semibold text-[#192c23]">
                  Government Higher Secondary School
                </p>
              </div>
              <p className="mt-3 text-sm leading-6 text-[#68736c]">
                An educational institution committed to learning,
                growth and the future of every student.
              </p>
            </div>
          </div>

          {/* Enquiry form */}
          <div className="rounded-3xl border border-[#e8ece6] bg-white p-6 shadow-[0_15px_60px_rgba(24,49,35,0.06)] sm:p-9 lg:p-10">
            <div className="mb-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e9eee8] text-[#315b43]">
                <MessageSquare size={21} />
              </div>

              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-[#192c23]">
                Send us an enquiry
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#778078]">
                Fill in the details below and share your message with us.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="contact-label">
                    Full Name <span>*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    value={form.name}
                    onChange={updateField}
                    placeholder="Enter your name"
                    className={inputClass("name")}
                  />
                  {errors.name && (
                    <p className="contact-error">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="contact-label">
                    Email Address <span>*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={updateField}
                    placeholder="you@example.com"
                    className={inputClass("email")}
                  />
                  {errors.email && (
                    <p className="contact-error">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-phone" className="contact-label">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={updateField}
                    placeholder="Enter phone number"
                    className={inputClass("phone")}
                  />
                  {errors.phone && (
                    <p className="contact-error">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-subject" className="contact-label">
                    Subject <span>*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    value={form.subject}
                    onChange={updateField}
                    placeholder="What is this regarding?"
                    className={inputClass("subject")}
                  />
                  {errors.subject && (
                    <p className="contact-error">{errors.subject}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="contact-label">
                  Your Message <span>*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={updateField}
                  placeholder="Write your message here..."
                  className={`${inputClass("message")} resize-y`}
                />
                {errors.message && (
                  <p className="contact-error">{errors.message}</p>
                )}
              </div>

              {notice && (
                <div
                  role="status"
                  className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800"
                >
                  {notice}
                </div>
              )}

              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#244c37] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#183b29] sm:w-auto"
              >
                Send Enquiry
                <Send
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              <p className="text-xs leading-5 text-[#929b93]">
                Your details are used only to prepare your enquiry email.
                Email submission requires the school's official email address.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="px-6 pb-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b8050]">
                Find Us
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#192c23]">
                Visit our school
              </h2>
              <p className="mt-2 text-sm text-[#778078]">
                Find our location on Google Maps.
              </p>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#dce4dc] bg-white px-5 py-3 text-sm font-semibold text-[#315b43] transition-colors hover:border-[#315b43] sm:self-auto"
            >
              Get Directions <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#e3e9e2] bg-[#e9eee8] shadow-sm">
            <iframe
              title="Government Higher Secondary School Anantpura location"
              src={mapUrl}
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
