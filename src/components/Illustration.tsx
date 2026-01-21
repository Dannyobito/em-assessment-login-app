import React from "react";
import laptopDesktopSvg from "../assets/young man sitting in front of laptop-desktop.svg";
import laptopMobileSvg from "../assets/young man sitting in front of laptop-mobile.svg";
import { BackgroundShape } from "./Icons";

export const Illustration: React.FC = () => {
  return (
    <div className="login-illustration">
      <div className="login-illustration__bg">
        <BackgroundShape variant="desktop" />
        <BackgroundShape variant="mobile" />
      </div>

      <picture>
        <source media="(max-width: 56.25em)" srcSet={laptopMobileSvg} />
        <img
          src={laptopDesktopSvg}
          alt="Person working on laptop"
          className="login-illustration__image"
          width={400}
          height={400}
          loading="eager"
        />
      </picture>
    </div>
  );
};

