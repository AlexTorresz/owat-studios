import { useState } from "react";
import Paragraph from "../components/Paragraph";
import Project from "../components/Project";
import bulls from "../assets/projects/bulls-back.png";
import prumo from "../assets/projects/prumo-back.png";
import ProjectModal, {
  type ProjectModalProps,
} from "../components/ProjectModal";
import Technology from "../components/Technology";
import {
  FaDatabase,
  FaFileExcel,
  FaFilePowerpoint,
  FaMicrochip,
  FaNodeJs,
  FaReact,
  FaTerminal,
} from "react-icons/fa";
import {
  SiCss,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiPostgresql,
  SiPrisma,
  SiTypescript,
  SiVite,
  SiZod,
} from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";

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
        || REPOS & <span className="text-(--color-accent)">PROJECTS</span> ||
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
              frontend: (
                <div>
                  <Technology icon={FaReact} tech="React 19" color="#00D8FF" />
                  <Technology
                    icon={SiTypescript}
                    tech="TypeScript"
                    color="#3178C6"
                  />
                  <Technology
                    icon={RiTailwindCssFill}
                    tech="Tailwind CSS 4"
                    color="#00bcff"
                  />
                  <Technology icon={SiVite} tech="Vite" color="#8b21bc" />
                </div>
              ),
              api: (
                <div>
                  <Technology
                    icon={FaNodeJs}
                    tech="Node.js 22+"
                    color="#83BA63"
                  />
                  <Technology
                    icon={SiExpress}
                    tech="Express.js 5"
                    color="#ffffff"
                  />
                  <Technology icon={SiZod} tech="Zod" color="#3e81ff" />
                </div>
              ),
              database: (
                <div>
                  <Technology
                    icon={SiPostgresql}
                    tech="PostgreSQL 15"
                    color="#008BB9"
                  />
                  <Technology
                    icon={SiPrisma}
                    tech="Prisma ORM 7"
                    color="#F3C306"
                  />
                </div>
              ),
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
              desc: "O Prumo Two automatiza a atualização de planilhas e transforma os dados em painéis para acompanhar demandas. O Atualizador de Base cruza arquivos do Excel, aplica as regras da operação e gera uma planilha consolidada para download. O Supervisor de Demandas usa essa planilha e o histórico de movimentações para mostrar prazos, status e produtividade por setor.",
              urlStatus: "RESTRITO",
              creationDate: "01/11/2026",
              frontend: (
                <>
                  <Technology
                    icon={SiHtml5}
                    tech="HTML5 offline"
                    color="#E34F26"
                  />
                  <Technology icon={SiCss} tech="CSS" color="#663399" />
                  <Technology
                    icon={SiJavascript}
                    tech="JavaScript"
                    color="#F7DF1E"
                  />
                  <Technology
                    icon={FaMicrochip}
                    tech="Web Workers"
                    color="#F7DF1E"
                  />
                  <Technology
                    icon={FaFileExcel}
                    tech="SheetJS 0.20.3"
                    color="#21A366"
                  />
                  <Technology
                    icon={FaFilePowerpoint}
                    tech="PptxGenJS 3.12.0"
                    color="#D35230"
                  />
                </>
              ),
              api: (
                <Technology
                  icon={FaTerminal}
                  tech="PowerShell"
                  color="#5391FE"
                />
              ),
              database: (
                <Technology
                  icon={FaDatabase}
                  tech="IndexedDB"
                  color="#5391FE"
                />
              ),
            })
          }
        />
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
