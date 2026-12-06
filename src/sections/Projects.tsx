import Paragraph from "../components/Paragraph";
import Project from "../components/Project";

const Projects = () => {
  return (
    <div id="projects" className="py-5 w-[98%] flex flex-col m-auto">
      <Paragraph>
        OW // NOSSOS MELHORES E MAIS RECENTES PROJETOS — HOSPEDADOS E COM
        REPOSITÓRIO
      </Paragraph>
      <Project />
    </div>
  );
};

export default Projects;
