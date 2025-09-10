import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FaGoogle } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaGooglePlay } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
import Link from "next/link";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
export const Footer = () => {
  return (
    <footer id="footer" className="footer ">
      <div className="footer-top">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-md-6 col-12">
              <div className="single-footer">
                <h2>Wake Up Brew</h2>
                <p>
                  Join us for upcoming events, including coffee tastings,
                  brewing workshops, and meet-the-roaster sessions.
                </p>

                <ul className="social p-0">
                  <li>
                    <Link href="#">
                      <FaFacebook />
                    </Link>
                  </li>
                  <li>
                    <Link href="#">
                      <FaGoogle />
                    </Link>
                  </li>
                  <li>
                    <Link href="#">
                      <FaXTwitter />
                    </Link>
                  </li>
                  <li>
                    <Link href="#">
                      <FaGooglePlay />
                    </Link>
                  </li>
                  <li>
                    <Link href="#">
                      <FaPinterest />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-md-6 col-12">
              <div className="single-footer f-link">
                <h2>Quick Links</h2>
                <div className="row">
                  <div className="col-lg-12 col-md-6 col-12">
                    <ul className="p-0">
                      <li>
                        <Link href="#">
                          <i
                            className="fa fa-caret-right"
                            aria-hidden="true"
                          ></i>
                          Home
                        </Link>
                      </li>
                      <li>
                        <Link href="#">
                          <i
                            className="fa fa-caret-right"
                            aria-hidden="true"
                          ></i>
                          About Us
                        </Link>
                      </li>
                      <li>
                        <Link href="#">
                          <i
                            className="fa fa-caret-right"
                            aria-hidden="true"
                          ></i>
                          Services
                        </Link>
                      </li>
                      <li>
                        <Link href="#">
                          <i
                            className="fa fa-caret-right"
                            aria-hidden="true"
                          ></i>
                          Our Offers
                        </Link>
                      </li>
                      <li>
                        <Link href="#">
                          <i
                            className="fa fa-caret-right"
                            aria-hidden="true"
                          ></i>
                          Other
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-12">
              <div className="single-footer">
                <h2>Open Hours</h2>
                <p>Our coffee beans in the your city</p>
                <ul className="time-sidual p-0">
                  <li className="day">
                    Monday - Fridayp <span>8.00-20.00</span>
                  </li>
                  <li className="day">
                    Saturday <span>9.00-18.30</span>
                  </li>
                  <li className="day">
                    Monday - Thusday <span>9.00-15.00</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-12">
              <div className="single-footer">
                <h2>Newsletter</h2>
                <p>Explore the fascinating history of coffee</p>
                <form
                  action="mail/mail.php"
                  method="get"
                  target="_blank"
                  className="newsletter-inner"
                >
                  <input
                    name="email"
                    placeholder="Email Address"
                    className="common-input"
                    onfocus="this.placeholder = ''"
                    onblur="this.placeholder = 'Your email address'"
                    required=""
                    type="email"
                  />
                  <button className="button">
                    <MdOutlineKeyboardDoubleArrowRight />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="copyright">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-12">
              <div className="copyright-content">
                <p>
                  © Copyright 2024 | All Rights Reserved by
                  <Link href="https://wakeupbrew@info.com" target="_blank">
                    wakeupbrew@info.com
                  </Link>{" "}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
