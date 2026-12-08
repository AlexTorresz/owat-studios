import { MdOutlineDashboard, MdOutlineWeb } from "react-icons/md";
import { LuPlug, LuWorkflow } from "react-icons/lu";
import GridBox from "../components/Services/GridBox";
import Paragraph from "../components/Paragraph";

const Services = () => {
  return (
    <div className="w-full px-[2%]">
      <Paragraph>OW // QUAIS SÃO NOSSOS SERVIÇOS E COMO TRABALHAMOS</Paragraph>
      <h1 className="mt-6">
        O que a <span className="text-(--color-accent)">O'Wat</span> constrói?
      </h1>
      <h2 className="border-l-2 border-(--border-color) py-1.5 pl-3 mt-1.5 mb-6 text-(--color-text-secondary) text-[14px] w-[50%] italic">
        Do front-end ao back-end, desenvolvemos software pra tirar produtos do
        papel e evoluir aplicações que já estão em uso.
      </h2>
      <div>
        <div className="flex items-center justify-between gap-5">
          <GridBox
            icon={MdOutlineWeb}
            title="Sistemas web"
            content="Desenvolvemos sites, portais e aplicações web completas, da interface ao banco de dados, com recursos como login, áreas restritas e gestão de conteúdo."
          />
          <GridBox
            icon={LuWorkflow}
            title="Automações"
            content="Criamos fluxos que executam tarefas em horários definidos ou em resposta a eventos, como enviar notificações, processar arquivos e sincronizar informações"
          />
          <GridBox
            icon={LuPlug}
            title="APIs e integrações"
            content="Construímos APIs e conectamos aplicações a serviços de pagamento, autenticação e outras ferramentas que fazem parte do produto."
          />
          <GridBox
            icon={MdOutlineDashboard}
            title="Painéis e indicadores"
            content="Criamos painéis pra acompanhar o uso de um produto, o desempenho de uma operação ou os indicadores de um negócio."
          />
        </div>
      </div>
    </div>
  );
};

export default Services;
