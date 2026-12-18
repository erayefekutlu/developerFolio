import React from "react";
import "./Footer.scss";
import {greeting, uiText} from "../../portfolio";

export default function Footer() {
  return (
    <footer className="footer-div">
      <p className="footer-text">
        <span>
          {uiText.footer.themeBy}{" "}
          <a
            href="https://github.com/saadpasta/developerFolio"
            target="_blank"
            rel="noreferrer"
          >
            developerFolio
          </a>
        </span>
        <span aria-hidden="true"> | </span>
        <span>
          {uiText.footer.editedBy} {greeting.username}
        </span>
      </p>
    </footer>
  );
}
