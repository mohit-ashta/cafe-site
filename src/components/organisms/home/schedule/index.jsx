import scheduleData from "@/constants/scheduleData";
import Link from "next/link";
import React from "react";
import { PiTeaBagFill } from "react-icons/pi";
import { SiJusteat } from "react-icons/si";
import { TbTeapot } from "react-icons/tb";
import { MdArrowForward } from "react-icons/md";
export const Schedule = () => {
  console.log(scheduleData[2].description, "scheduleData");
  return (
    <section class="schedule">
      <div class="container">
        <div class="schedule-inner">
          <div class="row">
            {scheduleData.map((item, id) => (
              <div class="col-lg-4 col-md-6 col-12 " key={id}>
                <div class="single-schedule first">
                  <div class="inner">
                    <div class="icon">{item.icon}</div>
                    <div class="single-content">
                      <span>{item.title}</span>
                      <h4>{item.subtitle}</h4>
                      <div className="text-white">{item.description}</div>
                      <Link href={item.link}>
                        LEARN MORE
                        <MdArrowForward />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
