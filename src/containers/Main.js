import React, {useEffect, useState, lazy, Suspense} from "react";
import Header from "../components/header/Header";
import Greeting from "./greeting/Greeting";
import DeferredSection from "../components/deferredSection/DeferredSection";
import {
  achievementSection,
  blogSection,
  bigProjects,
  openSource,
  podcastSection,
  skillsSection,
  talkSection,
  twitterDetails,
  workExperiences
} from "../portfolio";
import {StyleProvider} from "../contexts/StyleContext";
import {useLocalStorage} from "../hooks/useLocalStorage";
import Skills from "./skills/Skills";
import StackProgress from "./skillProgress/skillProgress";
import Education from "./education/Education";
import StartupProject from "./StartupProjects/StartupProject";
import Achievement from "./achievement/Achievement";
import Contact from "./contact/Contact";
import Footer from "../components/footer/Footer";
import "./Main.scss";

const WorkExperience = lazy(() => import("./workExperience/WorkExperience"));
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
    <div className={isDark ? "portfolio dark-mode" : "portfolio"}>
      <StyleProvider value={{isDark: isDark, changeTheme: changeTheme}}>
        <Header />
        <main>
          <Greeting />
          {skillsSection.display && (
            <section id="skills">
              <Skills />
            </section>
          )}
          <StackProgress />
          <Education />
          {workExperiences.display && (
            <DeferredSection minHeight="400px">
              <Suspense fallback={null}>
                <WorkExperience />
              </Suspense>
            </DeferredSection>
          )}
          {bigProjects.display && (
            <section id="projects">
              <StartupProject />
            </section>
          )}
          {achievementSection.display && (
            <section id="achievements">
              <Achievement />
            </section>
          )}
          <section id="contact">
            {openSource.display && openSource.showGithubProfile === "true" ? (
              <Suspense fallback={<Contact />}>
                <Profile />
              </Suspense>
            ) : (
              <Contact />
            )}
          </section>
          {(blogSection.display ||
            talkSection.display ||
            twitterDetails.display ||
            podcastSection.display) && (
            <DeferredSection minHeight="1px">
              <Suspense fallback={null}>
                {blogSection.display && <Blogs />}
                {talkSection.display && <Talks />}
                {twitterDetails.display && <Twitter />}
                {podcastSection.display && <Podcast />}
              </Suspense>
            </DeferredSection>
          )}
        </main>
        <Footer />
        {hasInteracted && (
          <Suspense fallback={<div />}>
            <ScrollToTopButton />
          </Suspense>
        )}
      </StyleProvider>
    </div>
  );
};

export default Main;
