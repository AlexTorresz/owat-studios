import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Header from "./components/Header.tsx";
import Hero from "./sections/Hero.tsx";
import Projects from "./sections/Projects.tsx";
import ProjectModal from "./components/ProjectModal.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="w-[97%] flex flex-col m-auto">
      <Header />
      <hr />
      <Hero />
      <hr />
      <Projects />
      <hr />
      <ProjectModal />
    </div>
  </StrictMode>,
);
