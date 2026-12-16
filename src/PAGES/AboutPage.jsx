
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
  GraduationCap,
  FileCheck2,
  PackageCheck,
  Palette,
  Sparkles,
  CheckCircle2,
} from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
}

const skillCategories = [
  {
    number: '01',
    title: 'Web Development',
    description: 'Building responsive websites and modern digital experiences.',
    icon: Code2,
    skills: [
      'React.js',
      'JavaScript',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'Node.js',
      'MongoDB',
      'MySQL',
      'MS Excel',
      'MS Word',
      'Responsive Web Design',
      'Full Stack Development',
    ],
  },
  {
    number: '02',
    title: 'Visa Consultancy',
    description: 'Visa documentation, application support and client coordination.',
    icon: FileCheck2,
    skills: [
      'Visa Documentation',
      'Visa Application Processing',
      'Passport Verification',
      'Visa File Preparation',
      'Document Verification',
      'Client Coordination',
      'Customer Handling',
      'Application Tracking',
      'Appointment Scheduling',
      'Candidate Documentation',
      'Data Entry',
      'International Recruitment Support',
    ],
  },
  {
    number: '03',
    title: 'Warehouse & Logistics',
    description: 'Inventory control, stock handling and warehouse operations.',
    icon: PackageCheck,
    skills: [
      'Warehouse Operations',
      'Inventory Management',
      'Stock Management',
      'Goods Receiving',
      'Goods Dispatch',
      'Order Picking & Packing',
      'Loading & Unloading',
      'Stock Verification',
      'Barcode & Labeling',
      'Warehouse Documentation',
      'Material Handling',
      'Packaging & Sorting',
      'Workplace Safety',
    ],
  },
  {
    number: '04',
    title: 'Digital & Creative Skills',
    description: 'Creative design, branding and digital promotion.',
    icon: Palette,
    skills: [
      'Digital Marketing',
      'Social Media Management',
      'Branding & Promotion',
      'Content Creation',
      'Graphic Designing',
      'Logo Design',
      'Social Media Marketing',
      'Digital Content Planning',
      'Brand Identity',
      'UI/UX Design',
    ],
  },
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

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
        <span className="h-2 w-2 rounded-full bg-[#b7ff3c]" />
        {eyebrow}
      </p>

      <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-gray-950 dark:text-white sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-500 dark:text-gray-400 sm:text-base">
          {description}
        </p>
      )}
    </div>
  )
}

function SkillCard({ category, index }) {
  const Icon = category.icon

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group rounded-3xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#b7ff3c] hover:shadow-[0_15px_40px_rgba(0,0,0,0.06)] dark:border-white/10 dark:bg-[#171717] dark:hover:border-[#b7ff3c] sm:p-8"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold tracking-[0.2em] text-gray-400">
          {category.number}
        </span>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 text-[#a4e92d] transition-all duration-300 group-hover:border-[#b7ff3c] group-hover:bg-[#b7ff3c] group-hover:text-black dark:border-white/10 dark:group-hover:border-[#b7ff3c]">
          <Icon size={21} />
        </div>
      </div>

      <h3 className="mt-7 text-xl font-semibold tracking-tight text-gray-950 dark:text-white">
        {category.title}
      </h3>

      <p className="mt-3 min-h-[48px] text-sm leading-7 text-gray-500 dark:text-gray-400">
        {category.description}
      </p>

      <div className="my-6 h-px bg-gray-200 dark:bg-white/10" />

      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill, skillIndex) => (
          <span
            key={skill}
            className="rounded-full border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition-all duration-300 hover:border-[#b7ff3c] hover:bg-[#b7ff3c] hover:text-black dark:border-white/10 dark:text-gray-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.article>
  )
}

function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl overflow-hidden px-5 pb-20 pt-10 sm:px-8 lg:px-12 lg:pt-16">

      {/* ABOUT INTRODUCTION */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: { staggerChildren: 0.15 },
          },
        }}
        className="mb-20"
      >
        <motion.div variants={fadeUp}>
          <span className="mb-7 inline-flex items-center gap-3 rounded-full border border-gray-300 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500 dark:border-white/10 dark:text-gray-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b7ff3c] opacity-75" />
              <span className="relative h-2 w-2 rounded-full bg-[#b7ff3c]" />
            </span>
            Get to know me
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
          className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-[-0.065em] text-gray-950 dark:text-white sm:text-6xl lg:text-[76px]"
        >
          More than just
          <br />
          <span className="relative inline-block text-[#a4e92d]">
            writing code.
            <span className="absolute -bottom-1 left-0 h-[3px] w-full bg-[#b7ff3c]" />
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-8 max-w-2xl text-base leading-8 text-gray-600 dark:text-gray-400 sm:text-lg"
        >
          A BCA graduate with experience in web development,
          visa consultancy, client coordination and warehouse
          operations. I enjoy exploring technology, developing
          new skills and turning ideas into practical solutions.
        </motion.p>
      </motion.section>

      {/* ABOUT ME */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
        className="border-t border-gray-200 pt-14 dark:border-white/10"
      >
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              <span className="h-2 w-2 rounded-full bg-[#b7ff3c]" />
              About Me
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.05em] text-gray-950 dark:text-white sm:text-5xl">
              Learning,
              <br />
              <span className="text-gray-400 dark:text-gray-500">
                growing &
              </span>
              <br />
              creating.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-9 text-gray-600 dark:text-gray-400">
              I'm Ankit Batviya, a BCA graduate from Bhakta Kavi
              Narsinh Mehta University. My professional experience
              includes web development, visa documentation,
              client coordination and warehouse operations.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-500 dark:text-gray-400">
              I have practical knowledge of React.js, JavaScript,
              Node.js and MongoDB. Alongside technology, I enjoy
              working with documentation, customer communication,
              inventory management and creative digital projects.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-500 dark:text-gray-400">
              My goal is to keep learning, strengthen my professional
              capabilities and explore opportunities across technology
              and business operations.
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-gray-950 transition-all hover:gap-4 hover:text-[#a4e92d] dark:text-white"
            >
              Let's connect
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* PROFESSIONAL INTERESTS */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="mt-24 border-t border-gray-200 pt-12 dark:border-white/10"
      >
        <SectionHeading
          eyebrow="What I Do"
          title="My Professional Interests"
          description="My experience and interests span multiple areas, combining technical knowledge, operational skills and creative thinking."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Code2,
              title: 'Development',
              text: 'Building modern web applications.',
            },
            {
              icon: FileCheck2,
              title: 'Visa Consultancy',
              text: 'Documentation and client support.',
            },
            {
              icon: PackageCheck,
              title: 'Warehouse',
              text: 'Inventory and logistics operations.',
            },
            {
              icon: Palette,
              title: 'Creative',
              text: 'Branding and digital marketing.',
            },
          ].map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group rounded-2xl border border-gray-200 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#b7ff3c] dark:border-white/10"
              >
                <Icon
                  size={26}
                  className="text-[#a4e92d] transition-transform duration-300 group-hover:scale-110"
                />

                <h3 className="mt-6 text-lg font-semibold text-gray-950 dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  {item.text}
                </p>
              </motion.div>
            )
          })}
        </div>
      </motion.section>

      {/* SKILLS & TECHNOLOGIES */}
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

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-950 dark:text-white sm:text-4xl">
              Skills & Expertise
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-500 dark:text-gray-400">
              A combination of technical, professional, operational
              and creative skills.
            </p>
          </div>

          <Sparkles size={30} className="text-[#a4e92d]" />
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={category.number}
              category={category}
              index={index}
            />
          ))}
        </div>
      </motion.section>

      {/* WORK EXPERIENCE */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="mt-24 border-t border-gray-200 pt-12 dark:border-white/10"
      >
        <div className="flex items-end justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              Career Journey
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-950 dark:text-white sm:text-4xl">
              Work Experience
            </h2>
          </div>

          <BriefcaseBusiness
            size={29}
            className="text-[#a4e92d]"
          />
        </div>

        <div className="mt-10">
          {experiences.map((item, index) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group grid gap-5 border-b border-gray-200 py-8 transition dark:border-white/10 md:grid-cols-[0.35fr_1fr]"
            >
              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 text-[#a4e92d] transition group-hover:border-[#b7ff3c] dark:border-white/10">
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
            </motion.div>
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
          <GraduationCap
            className="text-[#a4e92d]"
            size={29}
          />

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              Academic Background
            </p>

            <h2 className="mt-2 text-3xl font-semibold text-gray-950 dark:text-white">
              Education
            </h2>
          </div>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2">

          {/* BCA */}
          <div className="group rounded-2xl border border-gray-200 p-7 transition-all duration-300 hover:border-[#b7ff3c] dark:border-white/10">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#9bdc2b]">
                2023 — 2026
              </p>

              <CheckCircle2
                size={21}
                className="text-[#a4e92d]"
              />
            </div>

            <h3 className="mt-5 text-xl font-semibold text-gray-950 dark:text-white">
              Bachelor of Computer Applications
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-500 dark:text-gray-400">
              Bhakta Kavi Narsinh Mehta University
            </p>

            <span className="mt-7 inline-flex rounded-full border border-[#b7ff3c] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#91ca26] dark:text-[#b7ff3c]">
              Graduate
            </span>
          </div>

          {/* MBA */}
          <div className="group relative overflow-hidden rounded-2xl border border-gray-200 p-7 transition-all duration-300 hover:border-[#b7ff3c] dark:border-white/10">

            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#b7ff3c]/10 blur-[70px]" />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#9bdc2b]">
                  Upcoming Education
                </p>

                <Sparkles
                  size={21}
                  className="text-[#a4e92d]"
                />
              </div>

              <h3 className="mt-5 text-3xl font-semibold text-gray-950 dark:text-white">
                MBA
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500 dark:text-gray-400">
                Master of Business Administration
              </p>

              <span className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#b7ff3c] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-black">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-black" />
                Coming Soon
              </span>
            </div>
          </div>

        </div>
      </motion.section>

      {/* FINAL CONTACT SECTION */}
      <section className="mt-24 rounded-[2rem] bg-[#171717] p-8 sm:p-12 lg:p-14">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b7ff3c]">
          Let's Connect
        </p>

        <h2 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Have an opportunity?
          <br />
          <span className="text-gray-500">
            Let's talk.
          </span>
        </h2>

        <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400">
          Open to new opportunities, interesting projects,
          creative collaborations and professional growth.
        </p>

        <Link
          to="/contact"
          className="group mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#b7ff3c] px-7 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(183,255,60,0.3)]"
        >
          Get In Touch

          <ArrowUpRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-gray-500">
          © 2026 Ankit Batviya. All rights reserved.
        </div>
      </section>

    </main>
  )
}

export default AboutPage
