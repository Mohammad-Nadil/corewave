import React from "react";
import Container from "../Container";
import Button from "../Button";
import { FaPlay } from "react-icons/fa";
import men from "/men.png"

const Banner = () => {
  return (
    <section id="hero" className="bg-light py-28">
      <Container className={'flex items-center justify-between'}>
        <div className="text max-w-132 flex flex-col gap-y-8 font-lato">
          <div className="heading text-6xl font-light text-black flex flex-col ">
            <h2>Empower Your Team</h2>
            <span className="font-bold">with CoreWave's</span>
          </div>
          <p className="des text-xl text-secondary">
            Boost Productivity and Wellness in Your Organization with CoreWave's
            Advanced Tools and Techniques
          </p>
          <div className="btn flex items-center gap-x-5">
            <Button text={"Explore More"} />
            <Button
              className={
                "flex items-center gap-2 bg-transparent border  border-primary "
              }
            >
              <div className="icon text-primary text-xs rounded-full p-1.5 bg-white ">
                <FaPlay />
              </div>
              <p className="text-black">watch video</p>
            </Button>
          </div>
        </div>
        <div className="img max-w-135 aspect-square">
            <img className="h-full w-full" src={men} alt="men" />
        </div>
      </Container>
    </section>
  );
};

export default Banner;
