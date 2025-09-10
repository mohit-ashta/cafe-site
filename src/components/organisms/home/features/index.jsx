import Image from "next/image";
import React from "react";
import { IoPricetagSharp } from "react-icons/io5";
import { CiCoffeeCup } from "react-icons/ci";
import { BiSolidCoffeeAlt } from "react-icons/bi";
import { GiCoffeePot } from "react-icons/gi";
import { FeaturesData } from "@/constants/FeaturesData";
export const Features = () => {
  return (
    <section className="Feautes section">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-title">
              <h2>{FeaturesData[0].tittle}</h2>
              <IoPricetagSharp size={33} />
              <p>{FeaturesData[0].desc}</p>
            </div>
          </div>
        </div>
        <div className="row my-5">
          {FeaturesData[0].iconFeatures.map((item, id) => (
            <div className="col-lg-4 col-12" key={id}>
              <div className="single-features">
                <div className="signle-icon">{item.icon}</div>
                <h3>{item.tittle}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
