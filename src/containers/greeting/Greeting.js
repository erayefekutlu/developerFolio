import React, {useContext} from "react";
import "./Greeting.scss";
import manOnTable from "../../assets/images/manOnTable.svg";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import {greeting, uiText} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Greeting() {
  const {isDark} = useContext(StyleContext);
  if (!greeting.displayGreeting) {
    return null;
  }
  return (
    <div className="greet-main" id="greeting">
        <div className="greeting-main">
          <div className="greeting-text-div">
            <div>
              <h1
                className={isDark ? "dark-mode greeting-text" : "greeting-text"}
              >
                {" "}
                {greeting.title}{" "}
                <span className="wave-emoji">👋</span>
              </h1>
              <p
                className={
                  isDark
                    ? "dark-mode greeting-text-p"
                    : "greeting-text-p subTitle"
                }
              >
                {greeting.subTitle}
              </p>
              <div id="resume" className="empty-div"></div>
              <SocialMedia />
              <div className="button-greeting-div">
                <Button text={uiText.greeting.contact} href="#contact" />
                {greeting.resumeLink && (
                  <a
                    href="/resume.pdf"
                    download="Resume.pdf"
                    className="download-link-button"
                  >
                    <Button text={uiText.greeting.downloadResume} />
                  </a>
                )}
              </div>
            </div>
          </div>
          <div className="greeting-image-div">
            <img
              alt="man sitting on table"
              decoding="async"
              fetchpriority="high"
              src={manOnTable}
              width="996"
              height="828"
            />
          </div>
        </div>
      </div>
  );
}
