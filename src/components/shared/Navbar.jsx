import React from "react";
import Logo from "../../assets/logo.png";
import { NavLink } from "react-router";
import { IoHomeOutline } from "react-icons/io5";
import { CiStopwatch } from "react-icons/ci";
import { TfiStatsUp } from "react-icons/tfi";

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start ml-10">
        <img src={Logo} alt="Logo" />
      </div>
      <div className="navbar-end hidden lg:flex mr-10">
        <ul className="menu menu-horizontal px-1 ">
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
          <li className="ml-10">
            <NavLink
              to={"/Timeline"}
              className={({ isActive }) =>
                isActive ? "text-white bg-green-800 " : ""
              }
            >
              <CiStopwatch />
              Timeline
            </NavLink>
          </li>
          <li className="ml-10">
            <NavLink
              to={"/States"}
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
      {/* <div className="navbar-end">
    <a className="btn">Button</a>
  </div> */}
    </div>
  );
};

export default Navbar;
