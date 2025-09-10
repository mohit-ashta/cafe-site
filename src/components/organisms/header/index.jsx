import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { HiMiniPhone } from "react-icons/hi2";
import LOGOImg from "../../../../public/images/logo.png";
import { UpperheaderData, headerData } from "@/constants/headerData";
import { MdEmail } from "react-icons/md";
export const Header = () => {
  const [isDropDown, setIsDropDown] = useState(false);
  return (
    <header className="header">
      <div className="topbar">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-5 col-12">
              <ul className="top-link">
                {UpperheaderData.map((val, id) => (
                  <li>
                    <Link href={val.link} className="text-decoration-none">
                      {val.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-lg-6 col-md-7 col-12">
              <ul className="top-contact">
                <li>
                  <HiMiniPhone className="me-2" size={22} />
                  +94173-85308
                </li>
                <li>
                  <MdEmail className="me-2" size={22} />
                  <Link
                    href="mailto:wakeupbrew@info.com"
                    className="text-decoration-none"
                  >
                    wakeupbrew@info.com
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="header-inner">
        <div className="container">
          <div className="inner">
            <div className="row">
              <div className="col-lg-3 col-md-3 col-12">
                <div className="logo">
                  <sup className="fs-6"> WakeUp </sup>
                  <Link href="#" className="text-decoration-none">
                    <Image src={LOGOImg} alt="#" width={60} height={60} />
                  </Link>
                  <sub className="fs-6"> Brew </sub>
                </div>

                <div className="mobile-nav"></div>
              </div>
              <div className="col-lg-7 col-md-9 col-12">
                <div className="main-menu">
                  <nav className="navigation">
                    <ul className="nav menu">
                      {headerData.map((item, id) => (
                        <>
                          {item.dropdown ? (
                            <li>
                              <Link href="#" className="text-decoration-none">
                                {item.title}
                              </Link>
                              {item.dropdownItem.map((subMenu, id) => (
                                <ul className="dropdown">
                                  <li>
                                    <Link href="index.html">
                                      {subMenu.title}
                                    </Link>
                                  </li>
                                </ul>
                              ))}
                            </li>
                          ) : (
                            <li>
                              <Link href="#" className="text-decoration-none">
                                {item.title}
                              </Link>
                            </li>
                          )}
                        </>
                      ))}
                    </ul>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
