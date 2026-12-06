import { useState } from "react";
import Paragraph from "../components/Paragraph";
import Project from "../components/Project";
import bulls from "../assets/projects/bulls-back.png";
import prumo from "../assets/projects/prumo-back.png";
import ProjectModal, {
  type ProjectModalProps,
} from "../components/ProjectModal";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Omit<
    ProjectModalProps,
    "onClose"
  > | null>(null);

  return (
    <div id="projects" className="py-5 w-[98%] flex flex-col m-auto">
      <Paragraph className="mb-4">
        OW // NOSSOS MELHORES E MAIS RECENTES PROJETOS — HOSPEDADOS E COM
        REPOSITÓRIO
      </Paragraph>
      <h1 className="tracking-widest italic text-(--color-text-primary) font-sans mb-6 text-center uppercase text-[34px] font-bold">
        REPOS & PROJECTS
      </h1>
      <div className="projects-grid grid grid-cols-6 gap-6">
        <Project
          title="Bulls Project"
          href="https://bulls.watstudios.com.br/"
          src={bulls}
          alt="Bulls Finance"
          icon="finance"
          onOpen={() =>
            setSelectedProject({
              title: "Bulls Project",
              desc: "O Bulls conecta suas contas e cartões via Open Finance e reúne tudo em um único extrato. Você pode acompanhar faturas e gastos recorrentes, definir orçamentos e metas e planejar as despesas pelo ciclo do salário para saber quanto sobra até o próximo pagamento.",
              urlStatus: "OPERANTE",
              repoUrl: "https://github.com/AlexTorresz/bulls-finance",
              accessUrl: "https://bulls.watstudios.com.br/",
              creationDate: "03/12/2026",
            })
          }
        />
        <Project
          title="Prumo Two"
          href="https://prumo.watstudios.com.br/"
          src={prumo}
          alt="Prumo Two"
          icon="balance"
          onOpen={() =>
            setSelectedProject({
              title: "Prumo Two",
              desc: "O Prumo Two reúne o Atualizador de Base e o Supervisor de Demandas em uma única ferramenta. Ele cruza planilhas para atualizar a base de trabalho e transforma os dados em painéis para acompanhar demandas, prazos e produtividade por setor. A versão em arquivo HTML roda direto no navegador, inclusive offline.",
              urlStatus: "RESTRITO",
              creationDate: "01/11/2026",
            })
          }
        />
        <Project />
        <Project />
        <Project />
      </div>
      {selectedProject && (
        <ProjectModal
          {...selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
};

export default Projects;
