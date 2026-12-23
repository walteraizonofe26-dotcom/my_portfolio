import { NavLink, Link } from "react-router-dom";
import { FaGithub, FaLinkedinIn, FaFacebookF } from "react-icons/fa";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Skills", path: "/skills" },
  { label: "Projects", path: "/projects" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/your-username", icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com/in/your-username", icon: FaLinkedinIn },
  { label: "Facebook", href: "https://facebook.com/your-username", icon: FaFacebookF },
];

function Footer() {
  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 hover:text-electric dark:hover:text-skyblue ${
      isActive ? "text-electric dark:text-skyblue" : "text-slate-600 dark:text-slate-300"
    }`;

  return (
    <footer className="border-t border-slate-200 bg-white transition-colors duration-300 dark:border-white/10 dark:bg-surface/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="md:flex-1">
          <Link to="/" className="text-lg font-bold tracking-tight">
            WALTER MICHAEL<span className="text-electric dark:text-skyblue">.</span>
          </Link>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            © {new Date().getFullYear()} Walter Michael Aizonofe. All rights reserved.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} end={link.path === "/"} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* RIGHT: social icons */}
        <div className="flex gap-3 md:flex-1 md:justify-end">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-paper text-lg transition-colors duration-200 hover:border-electric hover:text-electric dark:border-white/10 dark:bg-surface dark:hover:border-skyblue dark:hover:text-skyblue"
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;