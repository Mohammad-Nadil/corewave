import React from "react";
import Container from "./Container";
import Button from "./Button";
import logo from "/Logo.png";

const Navbar = () => {
  const menus = [
    "home",
    "about",
    "portfolio",
    "services",
    "blog",
    "testimonial",
  ];

  return (
    <nav className="bg-light">
      <Container className={"flex items-center justify-between py-6"}>
        <div className="logo">
          <img src={logo} alt="logo" />
        </div>
        <div className="menu flex items-center gap-x-36">
          <ul className="flex items-center gap-x-11">
            {menus.map((item, index) => (
              <li
                key={index}
                className="capitalize font-medium font-lato text-black hover:text-primary-hover first:text-primary duration-300"
              >
                <a href={item === "home" ? "/" : item}>{item}</a>
              </li>
            ))}
          </ul>
          <Button text={"register"} />
        </div>
      </Container>
    </nav>
  );
};

export default Navbar;
