
import React from "react";
import { Link } from "react-router-dom";

import "./styles/footer.css";

const Footer = () => {
  return (
    <React.Fragment>
      <div className="footer">
        <div className="footer-links">
          <ul className="footer-nav-link-list">
            <li className="footer-nav-link-item">
              <a href="#home">Home</a>
            </li>
            <li className="footer-nav-link-item">
              <a href="#about">About</a>
            </li>
            <li className="footer-nav-link-item">
              <a href="#resume">Resume</a>
            </li>
            <li className="footer-nav-link-item">
              <a href="#projects">Projects</a>
            </li>
            <li className="footer-nav-link-item">
              <a href="#contacts">Contact</a>
            </li>
          </ul>
        </div>

        <div className="footer-credits">
          <div className="footer-credits-text">
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Footer;
