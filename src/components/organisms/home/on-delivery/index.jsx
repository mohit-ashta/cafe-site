import { PrimaryButton } from "@/components/atoms/primary-button";
import { OndeliveryData } from "@/constants/OndeliveryData";
import React from "react";

export const Ondelivery = () => {
  return (
    <section className="call-action overlay">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-12">
            <div className="content">
              <h2>{OndeliveryData[0].title}</h2>
              <p>{OndeliveryData[0].desc}</p>
              <div className="button">
                <PrimaryButton title={OndeliveryData[0].btnName} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
