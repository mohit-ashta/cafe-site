import { PiTeaBagFill } from "react-icons/pi";
import { SiJusteat } from "react-icons/si";
import { TbTeapot } from "react-icons/tb";
 export const scheduleData = [
  {
    icon: <PiTeaBagFill color="white" size={33} />,
    title: "Lorem Amet",
    subtitle: "Selection of coffee beans",
    description:
      "Lorem ipsum sit amet consectetur adipiscing elit. Vivamus et erat in lacus convallis sodales convallis sodales sodales. ",
    link: "#",
  },
  {
    icon: <SiJusteat color="white" size={33} />,
    title: "Fusce Porttitor",
    subtitle: "Summer Sale",
    description:
      "Lorem ipsum sit amet consectetur adipiscing elit. Vivamus et erat in lacus convallis sodales convallis sodales sodales.",
    link: "#",
  },
  {
    icon: <TbTeapot color="white" size={33} />,
    title: "Discover the finest time",
    subtitle: "Opening Hours",
    description: (
      <ul className="time-sidual">
        <li className="day">
          Monday - Friday <span>8.00-20.00</span>
        </li>
        <li className="day">
          Saturday <span>9.00-18.30</span>
        </li>
        <li className="day">
          Monday - Thusday <span>9.00-15.00</span>
        </li>
      </ul>
    ),
    link: "#",
  },
];

export default scheduleData;
