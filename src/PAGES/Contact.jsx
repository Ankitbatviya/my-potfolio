
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Download,
  Mail,
  Phone,
  MapPin,
  Send,
  Sparkles,
  CheckCircle2,
} from 'lucide-react'

const contactEmail = 'ankitbatviya94@gmail.com'
const contactPhone = '+919054028615'

const resumePath =
  'https://drive.google.com/uc?export=download&id=10ABB5uAJqPz3NNPr5L8oMvCRjz6ZCF-3'

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  const updateField = (event) => {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${form.name}`
    )

    const body = encodeURIComponent(
      `${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`
    )

    window.location.href =
      `mailto:${contactEmail}?subject=${subject}&body=${body}`
  }

  return (
    <main className="mx-auto max-w-7xl overflow-hidden px-5 pb-20 pt-10 sm:px-8 sm:pt-16 lg:px-12 lg:pt-16">

      {/* PAGE INTRODUCTION */}

      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mb-16"
      >
        <span className="mb-7 inline-flex items-center gap-3 rounded-full border border-gray-300 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500 dark:border-white/10 dark:text-gray-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b7ff3c] opacity-75" />
            <span className="relative h-2 w-2 rounded-full bg-[#b7ff3c]" />
          </span>
          Get In Touch
        </span>

        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-[-0.065em] text-gray-950 dark:text-white sm:text-6xl lg:text-[76px]">
          Let's start a
          <br />
          <span className="relative inline-block text-[#a4e92d]">
            conversation.
            <span className="absolute -bottom-1 left-0 h-[3px] w-full bg-[#b7ff3c]" />
          </span>
        </h1>

        <p className="mt-8 max-w-xl text-base leading-8 text-gray-600 dark:text-gray-400 sm:text-lg">
          Have a project, opportunity or interesting idea?
          I'd love to hear from you. Let's connect and
          create something meaningful.
        </p>
      </motion.section>

      {/* CONTACT CONTENT */}

      <section
        aria-labelledby="contact-title"
        className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10"
      >

        {/* LEFT CONTACT CARD */}

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-[#171717] p-7 text-white sm:p-10 lg:min-h-[650px] lg:p-12"
        >

          {/* Decorative Background */}

          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#b7ff3c]/10 blur-[80px]" />

          <div className="relative z-10">

            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#b7ff3c]">
              <Sparkles size={15} />
              Contact Details
            </p>

            <h2
              id="contact-title"
              className="mt-7 text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-5xl"
            >
              Have a good
              <br />
              idea?
              <span className="mt-2 block text-gray-500">
                Let's talk.
              </span>
            </h2>

            <p className="mt-7 max-w-md text-sm leading-8 text-gray-400 sm:text-base">
              Whether it's a web development project, a professional
              opportunity or a creative collaboration, feel free
              to get in touch.
            </p>

            {/* CONTACT INFORMATION */}

            <div className="mt-12 space-y-7">

              {/* EMAIL */}

              <a
                href={`mailto:${contactEmail}`}
                className="group flex items-center gap-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 text-[#b7ff3c] transition-all duration-300 group-hover:border-[#b7ff3c] group-hover:bg-[#b7ff3c] group-hover:text-black">
                  <Mail size={20} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-gray-500">
                    Email Address
                  </span>

                  <span className="mt-1 block break-all text-sm font-medium text-gray-200 transition-colors group-hover:text-[#b7ff3c] sm:text-base">
                    {contactEmail}
                  </span>
                </span>

                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-gray-500 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#b7ff3c]"
                />
              </a>

              {/* PHONE */}

              <a
                href={`tel:${contactPhone}`}
                className="group flex items-center gap-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 text-[#b7ff3c] transition-all duration-300 group-hover:border-[#b7ff3c] group-hover:bg-[#b7ff3c] group-hover:text-black">
                  <Phone size={20} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-gray-500">
                    Mobile Number
                  </span>

                  <span className="mt-1 block text-base font-medium text-gray-200 transition-colors group-hover:text-[#b7ff3c]">
                    +91 90540 28615
                  </span>
                </span>

                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-gray-500 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#b7ff3c]"
                />
              </a>

              {/* LOCATION */}

              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 text-[#b7ff3c]">
                  <MapPin size={20} />
                </span>

                <span>
                  <span className="block text-xs text-gray-500">
                    Location
                  </span>

                  <span className="mt-1 block text-sm font-medium text-gray-200">
                    Porbandar, Gujarat, India
                  </span>
                </span>
              </div>

            </div>
          </div>

          {/* RESUME DOWNLOAD */}

          <div className="relative z-10 mt-14 border-t border-white/10 pt-7">

            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
              Want to know more about my work?
            </p>

            <a
              href={resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-[#b7ff3c] px-6 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(183,255,60,0.3)] sm:w-auto"
            >
              <Download size={18} />

              Download My Resume

              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

          </div>
        </motion.div>

        {/* RIGHT CONTACT FORM */}

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-[2rem] border border-gray-200/80 bg-white p-6 transition-colors duration-300 dark:border-white/10 dark:bg-[#171717] sm:p-10 lg:p-12"
        >

          <div className="mb-9">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              Send An Enquiry
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-gray-950 dark:text-white">
              Let's work together.
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-500 dark:text-gray-400">
              Fill in the details below and tell me a little
              about what you have in mind.
            </p>
          </div>

          <form
            className="space-y-6"
            onSubmit={handleSubmit}
          >

            {/* NAME & EMAIL */}

            <div className="grid gap-6 sm:grid-cols-2">

              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Your Name

                <input
                  autoComplete="name"
                  className="mt-3 min-h-13 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm text-gray-950 outline-none transition-all placeholder:text-gray-400 focus:border-[#b7ff3c] focus:bg-white focus:ring-4 focus:ring-[#b7ff3c]/10 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:focus:bg-white/[0.06]"
                  name="name"
                  onChange={updateField}
                  placeholder="Enter your name"
                  required
                  value={form.name}
                />
              </label>

              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Email Address

                <input
                  autoComplete="email"
                  className="mt-3 min-h-13 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm text-gray-950 outline-none transition-all placeholder:text-gray-400 focus:border-[#b7ff3c] focus:bg-white focus:ring-4 focus:ring-[#b7ff3c]/10 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:focus:bg-white/[0.06]"
                  name="email"
                  onChange={updateField}
                  placeholder="you@example.com"
                  required
                  type="email"
                  value={form.email}
                />
              </label>

            </div>

            {/* MESSAGE */}

            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Your Message

              <textarea
                className="mt-3 min-h-48 w-full resize-y rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm text-gray-950 outline-none transition-all placeholder:text-gray-400 focus:border-[#b7ff3c] focus:bg-white focus:ring-4 focus:ring-[#b7ff3c]/10 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:focus:bg-white/[0.06]"
                name="message"
                onChange={updateField}
                placeholder="Tell me about your project, idea or opportunity..."
                required
                value={form.message}
              />
            </label>

            {/* SUBMIT */}

            <button
              className="group inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-[#b7ff3c] px-7 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(183,255,60,0.25)] sm:w-auto"
              type="submit"
            >
              Send Message

              <Send
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>

            <p className="flex items-center gap-2 text-xs leading-6 text-gray-400">
              <CheckCircle2
                size={15}
                className="shrink-0 text-[#9bdc2b]"
              />
              Your enquiry will be prepared in your email application.
            </p>

          </form>

        </motion.div>
      </section>

      {/* BOTTOM MESSAGE */}

      <motion.section
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mt-24 border-t border-gray-200 pt-10 text-center dark:border-white/10"
      >
        <Sparkles
          className="mx-auto text-[#a4e92d]"
          size={26}
        />

        <h2 className="mt-5 text-2xl font-semibold tracking-tight text-gray-950 dark:text-white sm:text-3xl">
          Good things start with a conversation.
        </h2>

        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          Thank you for visiting my portfolio.
        </p>
      </motion.section>

    </main>
  )
}

export default Contact
