import Paragraph from "./Paragraph";

const ProjectModal = () => {
  return (
    <div className="w-full h-full absolute flex justify-center items-center left-0 top-0 backdrop-blur-sm bg-[#0b0d10d1]">
      <div className="w-[27%] bg-(--color-surface) border border-(--color-accent) p-8">
        <div className="flex justify-between items-center">
          <Paragraph className="tracking-widest">
            OW // BULLS FINANCE - UNCENTRALIZED FINANCIAL SYSTEM
          </Paragraph>
          <button className="tracking-widest font-mono text-[10px] border-(--border-color) border py-1.5 px-4 hover:cursor-pointer hover:border-white transition duration-80">
            FECHAR
          </button>
        </div>
        <hr className="my-3" />
        <div className="leading-9 font-(family-name:--type-title) font-bold text-[25px] mt-3.5 mb-3.5">
          BULLS FINANCE - SISTEMA FINANCEIRO DESCENTRALIZADO
        </div>
        <div className="leading-[1.7] text-(--color-text-secondary) text-[.85rem] text-justify">
          Este componente modal demonstra o comportamento de sobreposição
          controlada do Design System O'Wat: borda de 1px em cor de destaque,
          contraste AAA, foco travado por teclado e ausência de sombras difusas
          decorativas.
        </div>
        <div className=" font-light leading-[1.7] bg-(--color-bg-deep) border border-(--border-color) p-3.5 font-mono text-(--color-text-primary) text-[.70rem] mt-4">
          <div>
            STATUS: <span className="text-(--color-accent)">OPERACIONAL</span>
          </div>
          <div>
            ACESSO: <span>https://bulls.watstudios.com.br/</span>
          </div>
          <div>
            DATA DE CRIAÇÃO: <span>04/12/2026</span>
          </div>
        </div>
        <div className="flex w-full justify-end mt-5 gap-2">
          <a
            href="https://bulls.watstudios.com.br/"
            target="_blank"
            className="text-[10px] py-[6.5px] px-5 font-mono font-bold transition duration-100 border border-(--border-color)
            hover:border-(--color-text-primary)"
          >
            REPOSITÓRIO
          </a>
          <a
            href="https://bulls.watstudios.com.br/"
            target="_blank"
            className="text-[10px] py-[6.5px] px-5 font-mono font-bold transition duration-100 bg-(--color-accent) text-(--color-bg) border border-(--color-accent)
            hover:bg-transparent hover:text-(--color-text-primary)"
          >
            ACESSAR
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
