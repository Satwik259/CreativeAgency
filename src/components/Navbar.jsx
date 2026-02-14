import { Link, NavLink } from "react-router-dom";
import logo from "../../images/logo.png";

export default function Navbar() {
  return (
    <nav className="bg-[#2A4D9B] text-white h-25 px-6 py-3 flex justify-between items-center">
        <Link to="/">
              <img src={logo}  className="h-16.25 w-auto object-contain" />
        </Link>

     <div className="flex space-x-6 text-white">

  <NavLink
    to="/"
    className={({ isActive }) =>
      `transition-colors hover:text-[#7EB6FF] ${
        isActive ? "font-bold text-white" : ""
      }`
    }
  >
    Home
  </NavLink>

  <NavLink
    to="/services"
    className={({ isActive }) =>
      `transition-colors hover:text-[#7EB6FF] ${
        isActive ? "font-bold text-white" : ""
      }`
    }
  >
    Services
  </NavLink>

  <NavLink
    to="/blog"
    className={({ isActive }) =>
      `transition-colors hover:text-[#7EB6FF] ${
        isActive ? "font-bold text-white" : ""
      }`
    }
  >
    Blog
  </NavLink>

  <NavLink
    to="/about"
    className={({ isActive }) =>
      `transition-colors hover:text-[#7EB6FF] ${
        isActive ? "font-bold text-white" : ""
      }`
    }
  >
    About
  </NavLink>

  <NavLink
    to="/contact"
    className={({ isActive }) =>
      `transition-colors hover:text-[#7EB6FF] ${
        isActive ? "font-bold text-white" : ""
      }`
    }
  >
    Contact
  </NavLink>

</div>

    </nav>
  );
}
