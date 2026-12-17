import React, {useContext} from "react";
import "./Footer.scss";
import StyleContext from "../../contexts/StyleContext";
import {uiText} from "../../portfolio";

export default function Footer() {
  const {isDark} = useContext(StyleContext);
  return (
    <div className="footer-div">
        <p className={isDark ? "dark-mode footer-text" : "footer-text"}>
          {uiText.footer.madeWith}
        </p>
        <p className={isDark ? "dark-mode footer-text" : "footer-text"}>
          {uiText.footer.themeBy}{" "}
          <a
            href="https://github.com/saadpasta/developerFolio"
            target="_blank"
            rel="noreferrer"
          >
            developerFolio
          </a>
        </p>
      </div>
  );
}
