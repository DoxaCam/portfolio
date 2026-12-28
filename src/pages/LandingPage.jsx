
import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";

import { faMailBulk } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTwitter,
  faGithub,
  faStackOverflow,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";

import Footer from "../components/common/footer.jsx";
import NavBar from "../components/common/nav";
import AllProjects from "../components/projects/allProjects.jsx";
import Resume from "../components/Resume.jsx"
import Contact from "../components/Contact.jsx"

import INFO from "../data/user";
import profileImage from "../assets/4c2ecd24e5292c385dc9007267b2b965.jpg";

import "../pages/styles/articles.css";
import "../pages/styles/homepage.css"

export default function LandingPage() {
  return (
    <React.Fragment>
      <Helmet>
        <title>{INFO.main.title}</title>
      </Helmet>

      <div id="home" className="page-content">
        <NavBar active="home" />
        <div className="content-wrapper">
          <div className="gradient-banner"></div>
          <div className="homepage-container">
            <div className="homepage-first-area">
              <div className="homepage-first-area-left-side">
                <div id="about" className="title homepage-title">
                  {INFO.homepage.title}
                </div>

                <div className="subtitle homepage-subtitle">
                  {INFO.homepage.description}
                </div>
              </div>

              <div className="homepage-first-area-right-side">
                <div className="homepage-image-container">
                  <div className="homepage-image-wrapper">
                    <img
                      src={profileImage}
                      alt="about"
                      className="homepage-image"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="homepage-socials">
              <a
                href={INFO.socials.twitter}
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon
                  icon={faTwitter}
                  className="homepage-social-icon"
                />
              </a>
              <a
                href={INFO.socials.github}
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon
                  icon={faGithub}
                  className="homepage-social-icon"
                />
              </a>
              <a
                href={INFO.socials.stackoverflow}
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon
                  icon={faStackOverflow}
                  className="homepage-social-icon"
                />
              </a>
              <a
                href={INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon
                  icon={faInstagram}
                  className="homepage-social-icon"
                />
              </a>
              <a
                href={`mailto:${INFO.main.email}`}
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon
                  icon={faMailBulk}
                  className="homepage-social-icon"
                />
              </a>
            </div>

            <div className="gradient-line"></div>
            <div id="resume" className="subtitlee">
              {"Resume:"}
            </div>
            <div>
              <Resume />
            </div>
            <div className="gradient-line"></div>
            <div id="projects" className="subtitlee">
              {"Projects:"}
            </div>
            <div className="homepage-projects">
              <AllProjects />
            </div>
            <div className="gradient-line"></div>
            <div id="contacts">
              < Contact />
            </div>
            <div className="page-footer">
              <Footer />
            </div>
            <div className="gradient-banner"></div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

