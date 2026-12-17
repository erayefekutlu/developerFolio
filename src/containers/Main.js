import React, {useEffect, useState, lazy, Suspense} from "react";
import Header from "../components/header/Header";
import Greeting from "./greeting/Greeting";
import DeferredSection from "../components/deferredSection/DeferredSection";
import {
  achievementSection,
  blogSection,
  openSource,
  podcastSection,
  skillsSection,
  talkSection,
  twitterDetails,
  workExperiences
} from "../portfolio";
import {StyleProvider} from "../contexts/StyleContext";
import {useLocalStorage} from "../hooks/useLocalStorage";
import "./Main.scss";

const Skills = lazy(() => import("./skills/Skills"));
const StackProgress = lazy(() => import("./skillProgress/skillProgress"));
const Education = lazy(() => import("./education/Education"));
const WorkExperience = lazy(() => import("./workExperience/WorkExperience"));
const StartupProject = lazy(() => import("./StartupProjects/StartupProject"));
const Achievement = lazy(() => import("./achievement/Achievement"));
const Contact = lazy(() => import("./contact/Contact"));
const Footer = lazy(() => import("../components/footer/Footer"));
const Blogs = lazy(() => import("./blogs/Blogs"));
const Talks = lazy(() => import("./talks/Talks"));
const Podcast = lazy(() => import("./podcast/Podcast"));
const Twitter = lazy(() => import("./twitter-embed/twitter"));
const Profile = lazy(() => import("./profile/Profile"));
const ScrollToTopButton = lazy(() => import("./topbutton/Top"));

const Main = () => {
  const darkPref = window.matchMedia("(prefers-color-scheme: dark)");
  const [isDark, setIsDark] = useLocalStorage("isDark", darkPref.matches);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const markAsInteracted = () => setHasInteracted(true);
    window.addEventListener("scroll", markAsInteracted, {once: true});
    window.addEventListener("pointerdown", markAsInteracted, {once: true});
    window.addEventListener("keydown", markAsInteracted, {once: true});

    return () => {
      window.removeEventListener("scroll", markAsInteracted);
      window.removeEventListener("pointerdown", markAsInteracted);
      window.removeEventListener("keydown", markAsInteracted);
    };
  }, []);

  const changeTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className={isDark ? "dark-mode" : null}>
      <StyleProvider value={{isDark: isDark, changeTheme: changeTheme}}>
        <>
          <Header />
          <Greeting />
          {skillsSection.display && (
            <DeferredSection id="skills" minHeight="720px">
              <Suspense fallback={null}>
                <Skills />
              </Suspense>
            </DeferredSection>
          )}
          <DeferredSection minHeight="480px">
            <Suspense fallback={null}>
              <StackProgress />
            </Suspense>
          </DeferredSection>
          <DeferredSection minHeight="400px">
            <Suspense fallback={null}>
              <Education />
            </Suspense>
          </DeferredSection>
          {workExperiences.display && (
            <DeferredSection minHeight="400px">
              <Suspense fallback={null}>
                <WorkExperience />
              </Suspense>
            </DeferredSection>
          )}
          {openSource.display && (
            <DeferredSection id="projects" minHeight="760px">
              <Suspense fallback={null}>
                <StartupProject />
              </Suspense>
            </DeferredSection>
          )}
          {achievementSection.display && (
            <DeferredSection id="achievements" minHeight="800px">
              <Suspense fallback={null}>
                <Achievement />
              </Suspense>
            </DeferredSection>
          )}
          <DeferredSection id="contact" minHeight="400px">
            <Suspense fallback={null}>
              <Contact />
            </Suspense>
          </DeferredSection>
          {(blogSection.display ||
            talkSection.display ||
            twitterDetails.display ||
            podcastSection.display ||
            openSource.showGithubProfile === "true") && (
            <DeferredSection minHeight="1px">
              <Suspense fallback={null}>
                {blogSection.display && <Blogs />}
                {talkSection.display && <Talks />}
                {twitterDetails.display && <Twitter />}
                {podcastSection.display && <Podcast />}
                {openSource.showGithubProfile === "true" && <Profile />}
              </Suspense>
            </DeferredSection>
          )}
          <DeferredSection minHeight="100px">
            <Suspense fallback={<div />}>
              <Footer />
            </Suspense>
          </DeferredSection>
          {hasInteracted && (
            <Suspense fallback={<div />}>
              <ScrollToTopButton />
            </Suspense>
          )}
        </>
      </StyleProvider>
    </div>
  );
};

export default Main;
