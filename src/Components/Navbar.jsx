import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

const Navbar = () => {
  const [isMenu, setIsMenu] = useState(false);

  const closeMenu = () => {
    setIsMenu(false);
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/#About" },
    { name: "Services", href: "/#Services" },
    { name: "Gallery", href: "/#Gallery" },
    { name: "Contact", href: "/#Contact" },
  ];

  return (
    <div className="absolute top-0 left-0 z-50 w-full">
      <div className="mx-auto w-full px-3 sm:px-8 md:px-12 lg:px-16">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="hidden md:block">
            <Link to="/">
              <img
                src="/ayo2.png"
                alt="Ayoemmanuel"
                className="w-30 sm:w-32 md:w-32 h-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden md:block">
            <ul className="flex items-center gap-5 lg:gap-8 text-white text-sm lg:text-base">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-amber-400 transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}

              <li>
                <Link
                  to="/support"
                  className="hover:text-amber-400 transition-colors duration-300"
                >
                  Support
                </Link>
              </li>
            </ul>
          </nav>

          {/* Desktop Booking Button */}
          <a
            href="/#Contact"
            className="hidden md:block px-4 lg:px-6 py-4 text-white hover:text-amber-400 hover:underline underline-offset-4 transition-all duration-300 text-base lg:text-xl whitespace-nowrap"
          >
            Book The Date
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenu(true)}
            aria-label="Open navigation menu"
            aria-expanded={isMenu}
            aria-controls="mobile-navigation"
            className="text-amber-200 hover:text-amber-400 cursor-pointer md:hidden"
          >
            <Menu size={28} />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenu && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 z-50 bg-[#151515] md:hidden"
        >
          <div className="flex justify-between items-center px-6 py-4">
            <Link
              to="/"
              onClick={closeMenu}
              className="text-stone-100 font-bold tracking-wider"
            >
              AYOEMMANUEL
            </Link>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="text-amber-400 hover:text-amber-300"
            >
              <X size={24} />
            </button>
          </div>

          {/* Mobile Links */}
          <div className="flex justify-center py-4 mt-6">
            <ul className="text-stone-100 flex flex-col gap-6 text-xl">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="block px-6 hover:text-amber-400 transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}

              <li>
                <Link
                  to="/support"
                  onClick={closeMenu}
                  className="block px-6 hover:text-amber-400 transition-colors duration-300"
                >
                  Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="flex justify-center items-center gap-7 mt-12 text-stone-100">
            <a
              href="https://www.facebook.com/share/19oF8sDqmR/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-amber-300 transition-colors duration-300"
            >
              <FaFacebookF size={22} />
            </a>

            <a
              href="https://www.instagram.com/iamayoemmanuel?srtk=MWtiZzAwcXd0OGZobw%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-amber-300 transition-colors duration-300"
            >
              <FaInstagram size={22} />
            </a>

            <a
              href="https://youtube.com/@iamayoemmanuel?feature=shared"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="hover:text-amber-300 transition-colors duration-300"
            >
              <FaYoutube size={22} />
            </a>
          </div>

          {/* Mobile Buttons */}
          <div className="mt-8 flex flex-col gap-4 text-center items-center py-4">
            <a
              href="/#Contact"
              onClick={closeMenu}
              className="rounded-2xl bg-amber-300 text-black font-semibold px-8 py-3 w-80 max-w-[90%] hover:bg-amber-400 transition duration-300"
            >
              Book The Date
            </a>

            <a
              href="/#Gallery"
              onClick={closeMenu}
              className="text-white bg-gray-700 rounded-2xl px-8 py-3 w-80 max-w-[90%] hover:bg-gray-800 transition duration-300"
            >
              Watch Performance
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
