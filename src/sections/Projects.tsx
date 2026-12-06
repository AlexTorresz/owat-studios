import Paragraph from "../components/Paragraph";
import Project from "../components/Project";
import bulls from "../assets/projects/bulls-back.png";
import prumo from "../assets/projects/prumo-back.png";

const Projects = () => {
  return (
    <div id="projects" className="py-5 w-[98%] flex flex-col m-auto">
      <Paragraph className="mb-4">
        OW // NOSSOS MELHORES E MAIS RECENTES PROJETOS — HOSPEDADOS E COM
        REPOSITÓRIO
      </Paragraph>
      <h1 className="tracking-widest italic text-(--color-text-primary) font-sans mb-4 text-center uppercase text-[34px] font-bold">
        REPOS & PROJECTS
      </h1>
      <div className="flex justify-between items-center">
        <Project
          title="Bulls Project"
          href="https://bulls.watstudios.com.br/"
          src={bulls}
          alt="Bulls Finance"
        />
        <Project
          title="Prumo Two"
          href="https://prumo.watstudios.com.br/"
          src={prumo}
          alt="Prumo Two"
        />
        <Project
          title="Bulls Project"
          href="https://bulls.watstudios.com.br/"
          src={bulls}
          alt="Bulls Finance"
        />
      </div>
    </div>
  );
};

export default Projects;
