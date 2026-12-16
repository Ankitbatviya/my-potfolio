
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Layers,
  Monitor,
  Smartphone,
  Sparkles,
  FolderGit2,
} from 'lucide-react'

const technologies = [
  'React.js',
  'Tailwind CSS',
  'Vite',
  'JavaScript',
  'React Router',
]

const features = [
  'Responsive Multi-page Layout',
  'Dark & Light Theme',
  'Animated User Interface',
  'Reusable React Components',
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
}

function ProjectPreview() {
  return (
    <div
      aria-label="Preview of Ankit Batviya portfolio website"
      className="relative flex min-h-[370px] items-center justify-center overflow-hidden bg-[#eeedf0] p-5 dark:bg-[#202020] sm:min-h-[480px] sm:p-10"
    >
      {/* BACKGROUND DECORATIONS */}
      <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-gray-400/40 dark:border-white/10" />
      <div className="absolute -bottom-28 -left-16 h-80 w-80 rounded-full border border-gray-400/40 dark:border-white/10" />

      <div className="absolute left-7 top-7 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 sm:left-10 sm:top-10">
        <span className="h-2 w-2 rounded-full bg-[#b7ff3c]" />
        Featured Project
      </div>

      {/* BROWSER MOCKUP */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 25 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-[480px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_25px_70px_rgba(0,0,0,0.15)] dark:border-white/10 dark:bg-[#151515]"
      >
        {/* BROWSER TOP BAR */}
        <div className="flex h-11 items-center gap-1.5 border-b border-gray-100 px-4 dark:border-white/10">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#f5c451]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#70cb73]" />

          <div className="ml-4 flex h-5 flex-1 items-center rounded-full bg-gray-100 px-3 dark:bg-white/[0.06]">
            <span className="text-[8px] text-gray-400">
              ankitbatviya.com
            </span>
          </div>
        </div>

        {/* WEBSITE PREVIEW */}
        <div className="relative min-h-[270px] overflow-hidden p-5 sm:min-h-[320px] sm:p-7">

          {/* Mini Navbar */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-tight text-gray-950 dark:text-white">
              AB.
            </span>

            <div className="flex items-center gap-3">
              <span className="text-[7px] text-gray-500">Home</span>
              <span className="text-[7px] text-gray-500">About</span>
              <span className="text-[7px] text-gray-500">Projects</span>
              <span className="rounded-full bg-[#b7ff3c] px-2 py-1 text-[7px] font-bold text-black">
                Contact
              </span>
            </div>
          </div>

          {/* Mini Hero */}
          <div className="mt-12 grid grid-cols-[1.1fr_0.9fr] items-center gap-3 sm:mt-16">
            <div>
              <span className="text-[7px] font-bold uppercase tracking-[0.2em] text-gray-400">
                Hello, I'm Ankit
              </span>

              <h3 className="mt-3 text-xl font-bold leading-[1.1] tracking-tight text-gray-950 dark:text-white sm:text-3xl">
                Building digital
                <br />
                experiences with
                <br />
                <span className="text-[#9bdc2b]">purpose.</span>
              </h3>

              <div className="mt-4 h-6 w-20 rounded-full bg-[#b7ff3c]" />
            </div>

            <div className="relative flex aspect-square items-center justify-center rounded-full border border-gray-200 dark:border-white/10">
              <div className="flex h-[65%] w-[65%] items-center justify-center rounded-[1.3rem] bg-[#171717] text-3xl font-bold tracking-tighter text-[#b7ff3c] shadow-xl dark:bg-[#292929] sm:text-4xl">
                AB
              </div>

              <span className="absolute -right-1 top-5 h-3 w-3 rounded-full bg-[#b7ff3c] shadow-[0_0_15px_#b7ff3c]" />
            </div>
          </div>

          {/* Mini Bottom Details */}
          <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-white/10">
            <span className="text-[8px] text-gray-400">
              Portfolio 2026
            </span>

            <span className="flex items-center gap-1 text-[8px] font-bold text-gray-700 dark:text-gray-300">
              Explore More
              <ArrowUpRight size={10} />
            </span>
          </div>
        </div>
      </motion.div>

      {/* FLOATING DEVICE ICON */}
      <div className="absolute bottom-7 right-7 flex h-12 w-12 items-center justify-center rounded-xl border border-gray-300 bg-white text-gray-800 shadow-lg dark:border-white/10 dark:bg-[#292929] dark:text-white sm:bottom-10 sm:right-10">
        <Monitor size={21} className="text-[#9bdc2b]" />
      </div>
    </div>
  )
}

function Projects() {
  return (
    <main className="mx-auto max-w-7xl overflow-hidden px-5 pb-20 pt-10 sm:px-8 sm:pt-16 lg:px-12 lg:pt-16">

      {/* ==================================
          PAGE INTRODUCTION
      ================================== */}

      <motion.section
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: { staggerChildren: 0.15 },
          },
        }}
        className="mb-16"
      >
        <motion.div variants={fadeUp}>
          <span className="mb-7 inline-flex items-center gap-3 rounded-full border border-gray-300 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500 dark:border-white/10 dark:text-gray-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b7ff3c] opacity-75" />
              <span className="relative h-2 w-2 rounded-full bg-[#b7ff3c]" />
            </span>
            My Creative Work
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-[-0.065em] text-gray-950 dark:text-white sm:text-6xl lg:text-[76px]"
        >
          Turning ideas
          <br />
          into
          <span className="relative ml-3 inline-block text-[#a4e92d]">
            reality.
            <span className="absolute -bottom-1 left-0 h-[3px] w-full bg-[#b7ff3c]" />
          </span>
        </motion.h1>

        <motion.div
          variants={fadeUp}
          className="mt-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
          <p className="max-w-xl text-base leading-8 text-gray-600 dark:text-gray-400 sm:text-lg">
            A collection of my development work, personal projects,
            experiments and creative ideas. Each project represents
            an opportunity to learn and build something better.
          </p>

          <div className="flex items-center gap-3 text-sm font-medium text-gray-500 dark:text-gray-400">
            <FolderGit2 size={19} className="text-[#a4e92d]" />
            Selected Projects
          </div>
        </motion.div>
      </motion.section>

      {/* ==================================
          FEATURED PROJECT
      ================================== */}

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeUp}
        className="border-t border-gray-200 pt-10 dark:border-white/10"
      >
        <div className="mb-7 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              Featured Work
            </p>

            <h2 className="mt-2 text-2xl font-semibold text-gray-950 dark:text-white sm:text-3xl">
              Selected Project
            </h2>
          </div>

          <span className="text-xs font-medium text-gray-400">
            01 / 01
          </span>
        </div>

        {/* PROJECT CARD */}
        <article className="grid overflow-hidden rounded-[2rem] border border-gray-200/80 bg-white transition-colors duration-300 dark:border-white/10 dark:bg-[#171717] lg:grid-cols-[1.05fr_0.95fr]">

          {/* LEFT PROJECT INFORMATION */}
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">

            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full border border-gray-200 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-500 dark:border-white/10 dark:text-gray-400">
                  Personal Project
                </span>

                <span className="flex items-center gap-2 text-xs font-medium text-gray-500">
                  <span className="h-2 w-2 rounded-full bg-[#b7ff3c]" />
                  Ongoing
                </span>
              </div>

              <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-[#9bdc2b]">
                Portfolio Development
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-gray-950 dark:text-white sm:text-5xl">
                Ankit Batviya
                <span className="mt-2 block text-gray-400 dark:text-gray-500">
                  Portfolio.
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-8 text-gray-500 dark:text-gray-400 sm:text-base">
                A personal multi-page portfolio designed to showcase
                my professional background, technical skills,
                experience and projects through a clean and
                interactive digital experience.
              </p>

              {/* TECHNOLOGIES */}
              <div className="mt-8">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">
                  Technologies Used
                </p>

                <div className="flex flex-wrap gap-2">
                  {technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-gray-200 px-4 py-2 text-xs font-medium text-gray-600 transition-all duration-300 hover:border-[#b7ff3c] hover:bg-[#b7ff3c] hover:text-black dark:border-white/10 dark:text-gray-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              {/* PROJECT FEATURES */}
              <div className="mt-9">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">
                  Key Features
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  {features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-2 text-xs leading-5 text-gray-600 dark:text-gray-400"
                    >
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#b7ff3c]" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* PROJECT FOOTER */}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 pt-6 dark:border-white/10">
              <span className="text-xs font-medium text-gray-400">
                Personal Portfolio · 2026
              </span>

              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-gray-950 transition-all hover:gap-3 hover:text-[#9bdc2b] dark:text-white"
              >
                Discuss a project
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* RIGHT PROJECT PREVIEW */}
          <ProjectPreview />

        </article>
      </motion.section>

      {/* ==================================
          MORE PROJECTS SECTION
      ================================== */}

      <motion.section
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mt-10 rounded-3xl border border-dashed border-gray-300 p-8 dark:border-white/15 sm:p-10"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <div className="flex items-center gap-3">
              <Sparkles size={19} className="text-[#a4e92d]" />

              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
                What's Next?
              </p>
            </div>

            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-gray-950 dark:text-white">
              More projects are on the way.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500 dark:text-gray-400">
              I'm continuously learning, experimenting with new
              technologies and working on new ideas. Stay tuned
              for more projects.
            </p>
          </div>

          <Link
            to="/about"
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-900 transition-all duration-300 hover:border-[#b7ff3c] hover:bg-[#b7ff3c] hover:text-black dark:border-white/15 dark:text-white"
          >
            About My Skills

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

        </div>
      </motion.section>

      {/* ==================================
          BOTTOM CTA
      ================================== */}

      <section className="mt-24 rounded-[2rem] bg-[#171717] p-8 sm:p-12 lg:p-14">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b7ff3c]">
          Have an Idea?
        </p>

        <h2 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Let's build something
          <br />
          <span className="text-gray-500">
            meaningful together.
          </span>
        </h2>

        <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400">
          Have a project in mind or want to collaborate?
          Let's connect and turn your idea into reality.
        </p>

        <Link
          to="/contact"
          className="group mt-8 inline-flex min-h-13 items-center gap-3 rounded-full bg-[#b7ff3c] px-7 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(183,255,60,0.3)]"
        >
          Let's Talk

          <ArrowUpRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>
      </section>

    </main>
  )
}

export default Projects

