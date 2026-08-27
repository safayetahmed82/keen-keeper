import React from "react";
import Logo from "../../assets/logo.png";
import { NavLink } from "react-router";
import { IoHomeOutline } from "react-icons/io5";
import { CiStopwatch } from "react-icons/ci";
import { TfiStatsUp } from "react-icons/tfi";

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm px-2 sm:px-4 lg:px-10 flex-col md:flex-row items-center md:items-stretch">
      <div className="navbar-start w-full md:flex-1 flex justify-center md:w-auto md:justify-start">
        <img src={Logo} alt="Logo" />
      </div>
      <div className="navbar-end w-full md:flex-1 flex justify-center md:w-auto md:justify-end mt-2 md:mt-0  ">
        <ul className="menu menu-horizontal px-1 flex justify-center gap-2 md:gap-0 ">
          <li>
            <NavLink
              to={"/"}
              className={({ isActive }) =>
                isActive ? "text-white bg-green-800 " : ""
              }
            >
              <IoHomeOutline />
              Home
            </NavLink>
          </li>
          <li className="md:ml-10">
            <NavLink
              to={"/friends"}
              className={({ isActive }) =>
                isActive ? "text-white bg-green-800 " : ""
              }
            >
              <CiStopwatch />
              Timeline
            </NavLink>
          </li>
          <li className="md:ml-10">
            <NavLink
              to={"/Stats"}
              className={({ isActive }) =>
                isActive ? "text-white bg-green-800 " : ""
              }
            >
              <TfiStatsUp />
              Stats
            </NavLink>
          </li>
        </ul>
      </div>
     
    </div>
  );
};

export default Navbar;
