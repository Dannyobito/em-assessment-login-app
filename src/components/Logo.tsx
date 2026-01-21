import React, { useState, useCallback } from "react";
import baseLogoSvg from "../assets/baselogo.svg";
import logo1Svg from "../assets/logo1.svg";
import logo2Svg from "../assets/logo2.svg";
import logo3Svg from "../assets/logo3.svg";
import logo4Svg from "../assets/logo4.svg";
import logo5Svg from "../assets/logo5.svg";

// Only the 5 variant logos for cycling (not base logo)
const variantLogos = [logo1Svg, logo2Svg, logo3Svg, logo4Svg, logo5Svg];

export const Logo: React.FC = () => {
  const [currentLogo, setCurrentLogo] = useState<string | null>(null);
  const [lastIndex, setLastIndex] = useState<number | null>(null);

  const getRandomLogo = useCallback(() => {
    // Get a random index that's different from the last one
    let randomIndex: number;
    do {
      randomIndex = Math.floor(Math.random() * variantLogos.length);
    } while (randomIndex === lastIndex && variantLogos.length > 1);

    setLastIndex(randomIndex);
    return variantLogos[randomIndex];
  }, [lastIndex]);

  const handleLogoInteraction = () => {
    setCurrentLogo(getRandomLogo());
  };

  const handleLogoLeave = () => {
    setCurrentLogo(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleLogoInteraction();
    }
  };

  return (
    <a
      href="/"
      className="logo"
      onMouseEnter={handleLogoInteraction}
      onMouseLeave={handleLogoLeave}
      onFocus={handleLogoInteraction}
      onBlur={handleLogoLeave}
      onKeyDown={handleKeyDown}
      aria-label="Evil Martians - Go to homepage"
    >
      <img
        src={currentLogo ?? baseLogoSvg}
        alt=""
        aria-hidden="true"
        width={83}
        height={40}
      />
    </a>
  );
};

