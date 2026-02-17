import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../../images/logo.png";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    const navLinkClass = ({ isActive }) =>
        `block py-2 transition-colors hover:text-[#7EB6FF] ${isActive ? "font-bold text-white" : ""
        }`;

    return (
        <nav className="bg-[#2A4D9B] text-white px-6 py-3">

            <div className="flex justify-between items-center">

                <Link to="/">
                    <img
                        src={logo}
                        className="h-16 w-auto object-contain"
                    />
                </Link>

                <div className="hidden md:flex space-x-6">
                    <NavLink to="/" className={navLinkClass}>Home</NavLink>
                    <NavLink to="/services" className={navLinkClass}>Services</NavLink>
                    <NavLink to="/blog" className={navLinkClass}>Blog</NavLink>
                    <NavLink to="/about" className={navLinkClass}>About</NavLink>
                    <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
                </div>

                <button
                    className="md:hidden"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <X size={28} /> : <Menu size={28} />}
                </button>

            </div>

            {open && (
                <div
                    className={`
    md:hidden overflow-hidden transition-all duration-300 ease-in-out
    ${open ? "max-h-60 opacity-100 mt-4" : "max-h-0 opacity-0"}
  `}
                >
                    <div className="flex flex-col space-y-3 pb-3">
                        <NavLink to="/" onClick={() => setOpen(false)} className={navLinkClass}>Home</NavLink>
                        <NavLink to="/services" onClick={() => setOpen(false)} className={navLinkClass}>Services</NavLink>
                        <NavLink to="/blog" onClick={() => setOpen(false)} className={navLinkClass}>Blog</NavLink>
                        <NavLink to="/about" onClick={() => setOpen(false)} className={navLinkClass}>About</NavLink>
                        <NavLink to="/contact" onClick={() => setOpen(false)} className={navLinkClass}>Contact</NavLink>
                    </div>
                </div>

            )}

        </nav>
    );
}
