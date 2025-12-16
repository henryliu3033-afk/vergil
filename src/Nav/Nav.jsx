import React, { useState } from "react";
import Logo from "../assets/ps5.png";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faList } from "@fortawesome/free-solid-svg-icons";

function Navbar() {
  const [isUserCenterOpen, setIsUserCenterOpen] = useState(false);
  const [isDataCenterOpen, setIsDataCenterOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(true);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const toggleUserCenter = () => {
    setIsUserCenterOpen((prev) => !prev);
  };

  const toggleDataCenter = () => {
    setIsDataCenterOpen((prev) => !prev);
  };

  return (
    <>
      <div className="bg-neutral-900 h-screen w-60 p-4 flex flex-col items-center sticky top-0 z-40 gap-10">
        <div className="flex flex-col gap-8">
          <Link to="/">
            <img src={Logo} alt="logo" className="w-40" />
          </Link>

          <button
            className="text-2xl absolute top-35 left-8 text-neutral-100  cursor-pointer md:hidden"
            onClick={toggleMenu}
          >
            <FontAwesomeIcon icon={faList} />
          </button>

          {menuOpen && (
            <>
              {/* User Center */}
              <div className="w-full flex flex-col gap-4">
                <button
                  className="font-bold text-2xl text-left text-neutral-100 cursor-pointer hover:text-indigo-400"
                  onClick={toggleUserCenter}
                >
                  User Center
                </button>

                {isUserCenterOpen && (
                  <ul className="pl-4 flex flex-col gap-2 text-lg text-neutral-400">
                    <li>
                      <Link to="/usercenter">-User Detail</Link>
                    </li>
                    <li>
                      <Link to="/private">-Private Setting</Link>
                    </li>
                  </ul>
                )}
              </div>

              {/* Data Center */}
              <div className="w-full flex flex-col gap-4">
                <button
                  className="font-bold text-2xl text-left cursor-pointer text-neutral-100 hover:text-indigo-400"
                  onClick={toggleDataCenter}
                >
                  Data Center
                </button>

                {isDataCenterOpen && (
                  <ul className="pl-4 flex flex-col gap-2 text-lg text-neutral-400">
                    <li>
                      <Link to="/database">-Data Base</Link>
                    </li>
                    <li>
                      <Link to="/datadetail">-Data Detail</Link>
                    </li>
                  </ul>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default Navbar;
