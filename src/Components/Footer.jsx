import React from "react";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <div className="w-full bg-black text-center ">
      <div className="  ">
        <h2 className="text-stone-100 text-xl md:text-2xl">
          Every Moment Deserves a Beautiful Soundtrack
        </h2>
        <p className="text-stone-400  mt-2">
          Thank you for being part of the experience. Until music brings us
          together again.
        </p>
        <hr className="border-0 h-px w-4/5 bg-amber-200 mx-auto mt-2"></hr>

        <div className="flex justify-center overflow-hidden py-4 mt-2">
          <nav aria-label="Footer navigation">
            <ul className="text-stone-100 flex flex-col md:flex-row gap-2 md:gap-1 text-sm">
              <li>
                <a
                  href="#Header"
                  className="block cursor-pointer hover:text-amber-400 transition duration-700 px-3"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#About"
                  className="block cursor-pointer px-3 hover:text-amber-400 transition duration-700"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="#Services"
                  className="flex items-center min-h-11 cursor-pointer px-3 py-3 hover:text-amber-400 transition duration-700"
                >
                  Services
                </a>
              </li>

              <li>
                <a
                  href="#Gallery"
                  className="block cursor-pointer px-3 hover:text-amber-400 transition duration-700"
                >
                  Gallery
                </a>
              </li>

              <li>
                <a
                  href="#Contact"
                  className="block cursor-pointer px-3 hover:text-amber-400 transition duration-700"
                >
                  Contact
                </a>
              </li>

              <li>
                <Link
                  to="/support"
                  className="block cursor-pointer px-4 hover:text-amber-400 transition duration-700"
                >
                  Support
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <hr className="border-0 h-px w-4/5 bg-amber-200 mx-auto mt-2"></hr>
        <div className="text-white flex mt-2  py-4  md:justify-center  gap-5  px-6">
          <p>AY0EMMANUEL</p>
          <h3>
            &copy; {new Date().getFullYear()} ayoemmanuel. All rights reserved.
          </h3>
        </div>
      </div>
    </div>
  );
};

export default Footer;
