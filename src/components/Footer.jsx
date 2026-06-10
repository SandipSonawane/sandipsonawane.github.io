import React from "react";
import logo from "../assets/img/logo_Sandip.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin, faGithub } from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  return (
    <>
      <footer className="bg-base-100 text-base-content border-t border-base-300">
        <div className="container mx-auto py-20">
          <div className="flex flex-col items-center justify-center space-y-4">
            <img src={logo} alt="logo" className="w-20 rounded-full" />
            <p className="text-center">Follow me on</p>
            <div className="flex space-x-4">
              <a
                href="https://www.linkedin.com/in/sandip-sonawane-32b759ba/"
                className="text-base-content hover:text-primary"
              >
                <FontAwesomeIcon icon={faLinkedin} size="lg" />
              </a>
              <a
                href="https://github.com/SandipSonawane"
                className="text-base-content hover:text-primary"
              >
                <FontAwesomeIcon icon={faGithub} size="lg" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
