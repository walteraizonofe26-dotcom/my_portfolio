import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { FiSun, FiMoon, FiMenu, FiX  } from "react-icons/fi";

const navLinks = [
    { label: "Home", path: "/" },
    { label: "Skills", path: "/skills" },
    { label: "Projects", path: "/projects" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
];

function Navbar({ theme, toggleTheme }) {
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);

    // NavLink gives us { isActive }, so we can colour the current page's link
    const linkClass = ({ isActive }) =>
        `text-sm font-medium transition-colors duration-200 hover:text-electric ${isActive ? "text-electric dark:text-skyblue" : "text-ink dark:text-slate-300"
        }`;

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-paper/90 backdrop-blur transition-colors duration-300 dark:border-white/10 dark:bg-navy/90">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* My logo */}
                <div className="flex flex-1 items-center">
                    <Link
                        to="/"
                        onClick={closeMenu}
                        className="text-lg font-bold tracking-tight text-ink dark:text-paper"
                    >
                        WALTER MICHAEL<span className="text-electric dark:text-skyblue">.</span>
                    </Link>
                </div>

                <nav className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <NavLink key={link.path} to={link.path} end={link.path === "/"} className={linkClass}>
                            {link.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="flex flex-1 items-center justify-end gap-3">
                    <button
                        onClick={toggleTheme}
                        aria-label="Toggle light and dark theme"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 text-ink transition-colors duration-200 hover:bg-slate-300 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
                    >
                        {theme === "dark" ? <FiSun size={20} /> : <FiMoon size={20} />}
                    </button>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle navigation menu"
                        aria-expanded={isOpen}
                        className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors duration-200 hover:text-electric md:hidden dark:text-paper"
                    >
                        {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                    </button>
                </div>
            </div>

            {/* MOBILE MENU: only rendered when isOpen is true */}
            {isOpen && (
                <nav className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 px-4 pb-4 pt-2 md:hidden dark:border-white/10">
                    <ul className="flex flex-col">
                        {navLinks.map((link) => (
                            <li key={link.path}>
                                <NavLink
                                    to={link.path}
                                    end={link.path === "/"}
                                    onClick={closeMenu}
                                    className={(state) => `block py-3 ${linkClass(state)}`}
                                >
                                    {link.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </header>
    );
}

export default Navbar;