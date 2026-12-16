
import { motion } from 'framer-motion'
import { Collapsible } from '@animate-ui/react/primitives/base-ui/collapsible'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Download,
  Code2,
  BriefcaseBusiness,
  GraduationCap,
  Sparkles,
  MapPin,
  Mail,
  Phone,
  Plus,
} from 'lucide-react'

import heroImage from '../assets/LOGO/hero.png'

const resumePath =
  'https://drive.google.com/uc?export=download&id=10ABB5uAJqPz3NNPr5L8oMvCRjz6ZCF-3'

const email = 'ankitbatviya94@gmail.com'
const phone = '+919054028615'

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
}

const skills = [
  'React.js',
  'JavaScript',
  'HTML',
  'CSS',
  'Node.js',
  'MongoDB',
  'MS Excel',
  'MS Word',
]

const experiences = [
  {
    role: 'Visa Consultant',
    company: 'Siddharth International',
    date: 'June 2026 — Present',
    description:
      'Assisting clients with visa applications, document preparation, verification, application processing and client coordination.',
  },
  {
    role: 'Web Development Intern',
    company: 'Maxgen Technologies Ltd',
    date: 'Dec 2025 — May 2026',
    description:
      'Developed responsive web interfaces using React.js, HTML, CSS and JavaScript. Worked on Node.js, MongoDB, debugging and reusable components.',
  },
  {
    role: 'Warehouse Executive',
    company: 'Medkart Pharmacy',
    date: 'Jan 2026 — Mar 2026',
    description:
      'Handled inventory management, product picking, stock verification, packing, dispatch preparation and warehouse operations.',
  },
]

function HomePage() {
  return (
    <main className="mx-auto max-w-7xl overflow-hidden px-5 pb-20 pt-10 sm:px-8 lg:px-12 lg:pt-16">

      {/* HERO SECTION */}

      <section
        id="home"
        className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16"
      >
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="relative z-10"
        >
          <motion.div variants={fadeUp}>
            <span className="mb-7 inline-flex items-center gap-3 rounded-full border border-gray-300 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500 dark:border-white/10 dark:text-gray-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b7ff3c] opacity-75" />
                <span className="relative h-2 w-2 rounded-full bg-[#b7ff3c]" />
              </span>
              Available for opportunities
            </span>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mb-4 text-sm font-medium tracking-wide text-gray-500 dark:text-gray-400"
          >
            Hello, I'm Ankit Batviya
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="text-5xl font-semibold leading-[1.05] tracking-[-0.065em] text-gray-950 dark:text-white sm:text-6xl lg:text-[76px]"
          >
            Building digital
            <br />
            experiences with
            <br />
            <span className="relative inline-block text-[#a4e92d]">
              purpose.
              <span className="absolute -bottom-1 left-0 h-[3px] w-full bg-[#b7ff3c]" />
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-8 max-w-xl text-base leading-8 text-gray-600 dark:text-gray-400 sm:text-lg"
          >
            BCA graduate and web development enthusiast with practical
            experience in React.js, JavaScript, Node.js and MongoDB.
            I enjoy creating responsive interfaces and building useful
            digital solutions.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href={resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-13 items-center gap-3 rounded-full bg-[#b7ff3c] px-7 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(183,255,60,0.3)]"
            >
              Download Resume
              <Download size={17} />
            </a>

            <Link
              to="/about"
              className="group inline-flex min-h-13 items-center gap-3 rounded-full border border-gray-300 px-7 text-sm font-semibold text-gray-900 transition hover:border-[#b7ff3c] hover:text-[#a4e92d] dark:border-white/15 dark:text-white"
            >
              About Me
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-12 flex flex-wrap items-center gap-5 border-t border-gray-200 pt-6 dark:border-white/10"
          >
            <div>
              <p className="text-2xl font-semibold text-gray-950 dark:text-white">
                BCA
              </p>
              <p className="mt-1 text-xs text-gray-500">Graduate</p>
            </div>

            <div className="h-10 w-px bg-gray-300 dark:bg-white/10" />

            <div>
              <p className="text-2xl font-semibold text-gray-950 dark:text-white">
                MERN
              </p>
              <p className="mt-1 text-xs text-gray-500">Development Stack</p>
            </div>

            <div className="h-10 w-px bg-gray-300 dark:bg-white/10" />

            <div>
              <p className="text-2xl font-semibold text-[#a4e92d]">
                2026
              </p>
              <p className="mt-1 text-xs text-gray-500">Portfolio</p>
            </div>
          </motion.div>
        </motion.div>

        {/* HERO IMAGE */}

        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-[500px]"
        >
          <div className="absolute inset-5 rounded-full bg-[#b7ff3c]/15 blur-[90px]" />

          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#171717] sm:min-h-[520px]">

            {/* Decorative Rings */}

            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#b7ff3c]/20" />

            <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full border border-[#b7ff3c]/20" />

            {/* Background Neon Circle */}

            <div className="absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b7ff3c]/10 blur-[70px]" />

            {/* Developer Label */}

            <div className="absolute left-8 top-8 z-20 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
              <Sparkles size={14} className="text-[#a4e92d]" />
              Creative Developer
            </div>

            {/* Profile Image */}

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute inset-0 z-10 flex items-end justify-center"
            >
              <img
                src={heroImage}
                alt="Ankit Batviya - Developer"
                className="h-[110%] w-auto max-w-none object-contain object-bottom drop-shadow-[0_20px_35px_rgba(0,0,0,0.25)]"
              />
            </motion.div>

            {/* Floating Developer Card */}

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute right-4 top-28 z-20 rounded-xl border border-white/10 bg-[#222]/90 p-3 shadow-xl backdrop-blur-md"
            >
              <Code2 size={23} className="text-[#9bdc2b]" />

              <p className="mt-2 text-xs font-bold text-white">
                Developer
              </p>

              <p className="text-[10px] text-gray-400">
                React & Node.js
              </p>
            </motion.div>

            {/* Bottom Gradient */}

            <div className="absolute bottom-0 left-0 z-20 w-full bg-gradient-to-t from-black via-black/60 to-transparent px-7 pb-7 pt-20">
              <p className="text-xs uppercase tracking-[0.2em] text-[#b7ff3c]">
                Based in Gujarat, India
              </p>

              <h2 className="mt-2 text-2xl font-semibold text-white">
                Ankit Batviya
              </h2>

              <p className="mt-1 text-sm text-gray-300">
                Turning ideas into digital reality.
              </p>
            </div>
          </div>

          {/* Decorative Neon Dot */}

          <div className="absolute -right-2 top-1/3 h-4 w-4 rounded-full bg-[#b7ff3c] shadow-[0_0_25px_#b7ff3c]" />
        </motion.div>
      </section>

      {/* ABOUT SECTION */}

      <motion.section
        id="about"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
        className="mt-28 border-t border-gray-200 pt-14 dark:border-white/10 sm:mt-36"
      >
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              <span className="h-2 w-2 rounded-full bg-[#b7ff3c]" />
              About Me
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.05em] text-gray-950 dark:text-white sm:text-5xl">
              More than just
              <br />
              <span className="text-gray-400 dark:text-gray-500">
                writing code.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-lg leading-9 text-gray-600 dark:text-gray-400">
              I'm Ankit Batviya, a BCA graduate from Bhakta Kavi Narsinh Mehta
              University. I have experience in web development, client
              coordination, visa documentation and warehouse operations.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-500 dark:text-gray-400">
              My technical interests include frontend development and
              full-stack applications. I enjoy learning new technologies,
              improving user experiences and turning practical ideas
              into working solutions.
            </p>

            <Collapsible.Root className="mt-8 border-t border-gray-200 dark:border-white/10">
              <Collapsible.Trigger className="group flex min-h-16 w-full items-center justify-between text-left text-sm font-semibold text-gray-900 transition hover:text-[#a4e92d] dark:text-white">
                Discover more about me

                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 transition group-data-[panel-open]:rotate-45 dark:border-white/15">
                  <Plus size={17} />
                </span>
              </Collapsible.Trigger>

              <Collapsible.Panel className="overflow-hidden">
                <div className="space-y-5 pb-7 text-sm leading-7 text-gray-500 dark:text-gray-400">
                  <p>
                    During my web development internship at Maxgen
                    Technologies, I worked on responsive interfaces,
                    reusable components and full-stack development concepts.
                  </p>

                  <p>
                    I also gained practical experience in client
                    documentation, inventory management, record keeping
                    and professional coordination.
                  </p>

                  <p>
                    My goal is to keep improving my technical abilities
                    and contribute to meaningful web development projects.
                  </p>
                </div>
              </Collapsible.Panel>
            </Collapsible.Root>

            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-gray-950 transition hover:gap-4 hover:text-[#a4e92d] dark:text-white"
            >
              Explore my background
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* SKILLS */}

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="mt-24 border-t border-gray-200 pt-12 dark:border-white/10"
      >
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              My Toolkit
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-950 dark:text-white">
              Skills & Technologies
            </h2>
          </div>

          <Code2 className="text-[#a4e92d]" size={30} />
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {skills.map((skill, index) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              className="rounded-full border border-gray-200 px-5 py-3 text-sm font-medium text-gray-700 transition duration-300 hover:border-[#b7ff3c] hover:bg-[#b7ff3c] hover:text-black dark:border-white/10 dark:text-gray-300"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </motion.section>

      {/* EXPERIENCE */}

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="mt-24 border-t border-gray-200 pt-12 dark:border-white/10"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
          Career Journey
        </p>

        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-950 dark:text-white">
          Work Experience
        </h2>

        <div className="mt-10 space-y-0">
          {experiences.map((item) => (
            <div
              key={item.role}
              className="group grid gap-5 border-b border-gray-200 py-8 transition dark:border-white/10 md:grid-cols-[0.35fr_1fr]"
            >
              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 text-[#a4e92d] dark:border-white/10">
                  <BriefcaseBusiness size={17} />
                </span>

                <span className="pt-2 text-xs text-gray-500">
                  {item.date}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-950 transition group-hover:text-[#a4e92d] dark:text-white">
                  {item.role}
                </h3>

                <p className="mt-1 text-sm font-medium text-[#9bdc2b]">
                  {item.company}
                </p>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-500 dark:text-gray-400">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* EDUCATION */}

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="mt-24 border-t border-gray-200 pt-12 dark:border-white/10"
      >
        <div className="flex items-center gap-3">
          <GraduationCap className="text-[#a4e92d]" size={28} />

          <h2 className="text-3xl font-semibold text-gray-950 dark:text-white">
            Education
          </h2>
        </div>

        <div className="mt-8 rounded-2xl border border-gray-200 p-7 transition hover:border-[#b7ff3c] dark:border-white/10">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#9bdc2b]">
            2023 — 2026
          </p>

          <h3 className="mt-3 text-xl font-semibold text-gray-950 dark:text-white">
            Bachelor of Computer Applications
          </h3>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Bhakta Kavi Narsinh Mehta University
          </p>
        </div>
      </motion.section>

      {/* CONTACT FOOTER */}

      <section className="mt-24 rounded-[2rem] bg-[#171717] p-8 sm:p-12">

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b7ff3c]">
          Let's Connect
        </p>

        <h2 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Have an opportunity?
          <br />
          <span className="text-gray-500">Let's talk.</span>
        </h2>

        <div className="mt-9 flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:gap-8">

          {/* WORKING EMAIL LINK */}

          <a
            href={`mailto:${email}?subject=${encodeURIComponent('Portfolio Contact')}`}
            className="group inline-flex w-fit items-center gap-3 text-sm text-gray-300 transition hover:text-[#b7ff3c]"
            aria-label={`Send email to ${email}`}
          >
            <Mail
              size={19}
              className="shrink-0 text-[#b7ff3c]"
            />

            <span>{email}</span>

            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

          {/* WORKING PHONE LINK */}

          <a
            href={`tel:${phone}`}
            className="group inline-flex w-fit items-center gap-3 text-sm text-gray-300 transition hover:text-[#b7ff3c]"
            aria-label={`Call ${phone}`}
          >
            <Phone
              size={19}
              className="shrink-0 text-[#b7ff3c]"
            />

            <span>+91 90540 28615</span>

            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

          {/* LOCATION */}

          <span className="inline-flex items-center gap-3 text-sm text-gray-400">
            <MapPin
              size={19}
              className="shrink-0 text-[#b7ff3c]"
            />
            Porbandar, Gujarat, India
          </span>

        </div>

        {/* COPYRIGHT */}

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-gray-500">
          © 2026 Ankit Batviya. All rights reserved.
        </div>

      </section>

    </main>
  )
}

export default HomePage
