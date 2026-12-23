import { Link } from "react-router-dom";
import { FaGithub, FaLinkedinIn, FaFacebookF, FaQuoteLeft } from "react-icons/fa";
import { FiArrowRight, FiMonitor, FiServer, FiDatabase, FiBox, FiMail } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import { projects } from "../data/Projects.jsx";

import profileImage from "../assets/images/image.png";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/your-username", icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com/in/your-username", icon: FaLinkedinIn },
  { label: "Facebook", href: "https://facebook.com/your-username", icon: FaFacebookF },
];

const stats = [
  { value: "10+", label: "Projects Built" },
  { value: "5K+", label: "People Reached" },
  { value: "2+", label: "Years of Development Experience" },
  { value: "13+", label: "Technologies" },
];

const skillGroups = [
  { title: "Frontend", icon: FiMonitor, items: "HTML5, CSS, Tailwind CSS, JavaScript, React.js, Next.js" },
  { title: "Backend & APIs", icon: FiServer, items: "Node.js, Express, REST APIs, Python" },
  { title: "Databases", icon: FiDatabase, items: "SQL, MongoDB" },
  { title: "Cloud & Tooling", icon: FiBox, items: "Git & GitHub, Docker, Vercel, CI/CD Pipelines" },
];

const testimonials = [
  {
    quote:
      "Walter turned a loosely defined set of requirements into a stable, well-documented web application. He asked the right questions early, delivered on schedule and kept us informed at every stage.",
    name: "Daniel Okafor",
    role: "Product Manager, Brightline Logistics",
  },
  {
    quote:
      "His code is clean and easy to review. The REST APIs he designed were consistent and well tested, which made integration with our frontend straightforward.",
    name: "Amina Bello",
    role: "Engineering Lead, Northgate Digital",
  },
  {
    quote:
      "Walter combines strong technical skills with a practical focus on the end user. He took full ownership of the project and delivered a product we were confident to launch.",
    name: "Chidi Eze",
    role: "Founder, Kestrel Labs",
  },
];

function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 py-12 sm:px-8 md:py-16 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-2 lg:gap-20 lg:px-12 xl:px-16">
        <div>
          <p className="inline-block rounded-full bg-blue-100 px-4 py-1.5 font-mono text-sm font-semibold tracking-wider text-blue-700 dark:bg-blue-900 dark:text-blue-200">
            HELLO, I'M
          </p>

          <h1 className="mt-5 text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Walter Michael
          </h1>

          <h2 className="mt-4 text-2xl font-semibold text-electric sm:text-3xl lg:text-4xl dark:text-skyblue">
            Full-Stack Software Developer
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl lg:text-2xl dark:text-slate-300">
            I build modern web applications, scalable backend systems and practical
            digital solutions that solve real-world problems.
          </p>

          {/* CTA buttons */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-skyblue px-8 py-3.5 text-base font-semibold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-400 lg:text-lg"
            >
              Explore My Work
              <FiArrowRight />
            </Link>
            <Link
              to="/contact"
              className="rounded-lg border border-slate-300 bg-white px-8 py-3.5 text-center text-base font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:border-electric hover:text-electric lg:text-lg dark:border-white/10 dark:bg-surface dark:hover:border-skyblue dark:hover:text-skyblue"
            >
              Let's Work Together
            </Link>
          </div>

          {/* Social links */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <p className="text-base font-semibold">Connect with me:</p>
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-300 bg-white text-xl transition-colors duration-200 hover:border-electric hover:text-electric dark:border-white/10 dark:bg-surface dark:hover:border-skyblue dark:hover:text-skyblue"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Photo */}
        <div className="relative mx-auto w-full max-w-md lg:mr-0 lg:max-w-lg xl:max-w-xl">
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-blue-200 sm:translate-x-4 sm:translate-y-4 dark:bg-blue-900" />

          <div className="relative rounded-3xl border border-slate-200 bg-white p-2 sm:p-3 dark:border-white/10 dark:bg-surface">
            <img
              src={profileImage}
              alt="Walter Michael Aizonofe"
              className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-slate-200 bg-white transition-colors duration-300 dark:border-white/10 dark:bg-surface/50">
        <div className="mx-auto grid max-w-[90rem] grid-cols-2 gap-4 px-5 py-10 sm:px-8 lg:grid-cols-4 lg:gap-6 lg:px-12 xl:px-16">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-paper p-6 transition-colors duration-300 sm:p-8 dark:border-white/10 dark:bg-surface"
            >
              <p className="text-4xl font-bold text-electric sm:text-5xl dark:text-skyblue">
                {stat.value}
              </p>
              <p className="mt-2 text-base text-slate-600 sm:text-lg dark:text-slate-300">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 md:py-24 lg:px-12 xl:px-16">
        <div className="grid items-center gap-8 lg:grid-cols-5 lg:gap-16">
          {/* Left: label + heading */}
          <div className="lg:col-span-2">
            <p className="text-base font-semibold text-electric sm:text-lg dark:text-skyblue">
              About
            </p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              A Little About Me
            </h2>
          </div>

          {/* Right: text + button */}
          <div className="lg:col-span-3">
            <p className="text-xl leading-relaxed text-slate-700 sm:text-2xl dark:text-slate-200">
              My journey into software development began with a simple curiosity about how
              the everyday tools we use actually work behind the scenes. Today, I turn
              complex requirements into clean, maintainable solutions across both frontend
              interfaces and backend services.
            </p>

            <p className="mt-6 text-lg leading-relaxed text-slate-600 sm:text-xl dark:text-slate-300">
              Whether I'm building responsive interfaces or designing reliable APIs, I care
              about writing thoughtful code that is easy to maintain and delivers real,
              dependable value to the people who use it.
            </p>

            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-7 py-3.5 text-base font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:border-electric hover:text-electric lg:text-lg dark:border-white/10 dark:bg-surface dark:hover:border-skyblue dark:hover:text-skyblue"
            >
              More About Me
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* CORE SKILLS */}
      <section className="border-y border-slate-200 bg-white transition-colors duration-300 dark:border-white/10 dark:bg-surface/50">
        <div className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 md:py-24 lg:px-12 xl:px-16">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Core Skills & Technologies
          </h2>
          <p className="mt-4 max-w-3xl text-lg text-slate-600 sm:text-xl dark:text-slate-300">
            Technologies I work with across the full stack to ship responsive interfaces
            and dependable backend systems.
          </p>

          {/* Skill cards */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {skillGroups.map(({ title, icon: Icon, items }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-paper p-8 transition-colors duration-300 dark:border-white/10 dark:bg-surface"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200">
                  <Icon size={28} />
                </div>
                <h3 className="mt-6 text-xl font-semibold sm:text-2xl">{title}</h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                  {items}
                </p>
              </div>
            ))}
          </div>

          <Link
            to="/skills"
            className="mt-10 inline-flex items-center gap-2 text-base font-semibold text-electric transition-colors duration-200 hover:text-blue-600 lg:text-lg dark:text-skyblue dark:hover:text-blue-300"
          >
            View all skills
            <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 md:py-24 lg:px-12 xl:px-16">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Featured Projects</h2>
            <p className="mt-4 max-w-3xl text-lg text-slate-600 sm:text-xl dark:text-slate-300">
              A selection of recent full-stack applications and developer tools built to
              solve practical problems.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-7 py-3.5 text-base font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:border-electric hover:text-electric sm:self-auto lg:text-lg dark:border-white/10 dark:bg-surface dark:hover:border-skyblue dark:hover:text-skyblue"
          >
            View All Projects
            <FiArrowRight />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {projects.slice(0, 3).map((project) => (
            <ProductCard key={project.id} {...project} />
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-y border-slate-200 bg-white transition-colors duration-300 dark:border-white/10 dark:bg-surface/50">
        <div className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 md:py-24 lg:px-12 xl:px-16">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Testimonials</h2>
          <p className="mt-4 max-w-3xl text-lg text-slate-600 sm:text-xl dark:text-slate-300">
            Feedback from clients, teammates and engineering leads I have worked with.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8">
            {testimonials.map((item) => (
              <figure
                key={item.name}
                className="flex flex-col rounded-2xl border border-slate-200 bg-paper p-8 dark:border-white/10 dark:bg-surface"
              >
                <FaQuoteLeft className="text-3xl text-electric dark:text-skyblue" />
                <blockquote className="mt-5 text-lg leading-relaxed text-slate-700 dark:text-slate-200">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-auto border-t border-slate-200 pt-5 dark:border-white/10">
                  <p className="text-lg font-semibold">{item.name}</p>
                  <p className="text-base text-slate-600 dark:text-slate-300">{item.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 md:py-24 lg:px-12 xl:px-16">
        <div className="flex flex-col gap-8 rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 lg:p-12 md:flex-row md:items-center md:justify-between dark:border-white/10 dark:bg-surface">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Have a project or role in mind?
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-slate-600 sm:text-xl dark:text-slate-300">
              I'm open to full-stack development roles, freelance builds and technical
              collaborations.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-skyblue px-8 py-3.5 text-base font-semibold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-400 lg:text-lg"
          >
            <FiMail />
            Let's Work Together
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;