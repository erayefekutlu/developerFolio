import React from "react";
import "./Progress.scss";
import {techStack, uiText} from "../../portfolio";
import skillImage from "../../assets/images/skill.svg";

export default function StackProgress() {
  if (techStack.viewSkillBars) {
    return (
      <div className="skills-container">
          <div className="skills-bar">
            <h1 className="skills-heading">{uiText.headings.proficiency}</h1>
            {techStack.experience.map((exp, i) => {
              const progressStyle = {
                width: exp.progressPercentage
              };
              return (
                <div key={i} className="skill">
                  <p>{exp.Stack}</p>
                  <div className="meter">
                    <span style={progressStyle}></span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="skills-image">
            <img
              alt={uiText.navigation.skills}
              decoding="async"
              loading="lazy"
              src={skillImage}
              width="647"
              height="632"
            />
          </div>
        </div>
    );
  }
  return null;
}
