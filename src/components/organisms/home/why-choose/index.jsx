import { whyChooseData } from "@/constants/whyChooseData";
import Image from "next/image";
import React from "react";
import { FaCoffee } from "react-icons/fa";
import { GiFastArrow } from "react-icons/gi";
export const WhyChoose = () => {
  console.log(whyChooseData, "whyChooseData");
  return (
    <>
      <section className="why-choose section">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title">
                <h2>{whyChooseData[0].title}</h2>
                <GiFastArrow size={22} />
                <p>{whyChooseData[0].desc}</p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-6 col-12">
              <div className="choose-left">
                <h3>{whyChooseData[0].name}</h3>
                <p>{whyChooseData[0].para1}</p>
                <p>{whyChooseData[0].para2}</p>
                <div className="row">
                  <div className="col-lg-6">
                    {whyChooseData[0].featuresPoints
                      ?.slice(0, 3)
                      .map((item, id) => (
                        <ul className="list">
                          <li>
                            {item.icon}
                            {item.title}
                          </li>
                        </ul>
                      ))}
                  </div>
                  <div className="col-lg-6">
                    {whyChooseData[0].featuresPoints
                      ?.slice(3, 6)
                      .map((item, id) => (
                        <ul className="list">
                          <li>
                            {item.icon}
                            {item.title}
                          </li>
                        </ul>
                      ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-12">
              <div className="choose-right"></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
