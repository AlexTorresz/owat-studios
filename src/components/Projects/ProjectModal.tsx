import { useEffect, type ReactNode } from "react";
import Paragraph from "../Paragraph";

type ProjectModalProps = {
  title: string;
  desc: string;
  urlStatus: string;
  accessUrl?: string;
  creationDate: string;
  repoUrl?: string;
  onClose: () => void;
  frontend?: ReactNode;
  api?: ReactNode;
  database?: ReactNode;
};

export type { ProjectModalProps };

const ProjectModal = ({
  title,
  desc,
  urlStatus,
  accessUrl,
  creationDate,
  repoUrl,
  onClose,
  frontend,
  api,
  database,
}: ProjectModalProps) => {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);
  return (
    <div
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="w-full h-full fixed flex justify-center items-center left-0 top-0 backdrop-blur-sm bg-[#0b0d10d1]"
    >
      <div className="w-[27%] bg-(--color-surface) border border-(--color-accent) p-8">
        <div className="flex justify-between items-center">
          <Paragraph className="tracking-widest uppercase">
            OW // {title}
          </Paragraph>
          <button
            type="button"
            onClick={onClose}
            className="tracking-widest font-mono text-[10px] border-(--border-color) border py-1.5 px-4 hover:cursor-pointer hover:border-white transition duration-80"
          >
            FECHAR [X]
          </button>
        </div>
        <hr className="my-3" />
        <div className="leading-9 font-(family-name:--type-title) font-bold text-[25px] mt-3.5 mb-3.5">
          {title}
        </div>
        <div className="leading-[1.7] text-(--color-text-secondary) text-[.85rem] text-justify">
          {desc}
        </div>
        <hr className="my-4" />
        <h2 className="text-[13px]">- Arquitetura e Tecnologias:</h2>
        <div className=" font-light leading-[1.7] bg-(--color-bg-deep) border border-(--border-color) p-3.5 font-mono text-(--color-text-primary) text-[.70rem] mt-1.5">
          <div>Frontend:</div>
          <ul className="ml-2 mb-2">{frontend}</ul>
          <div>API:</div>
          <ul className="ml-2 mb-2">{api}</ul>
          <div>Banco de Dados:</div>
          <ul className="ml-2 mb-2">{database}</ul>
        </div>
        <h2 className="text-[13px] mt-4">- Status e Acesso:</h2>
        <div className=" font-light leading-[1.7] bg-(--color-bg-deep) border border-(--border-color) p-3.5 font-mono text-(--color-text-primary) text-[.70rem] mt-1.5">
          <div>
            STATUS:{" "}
            {urlStatus === "OPERANTE" ? (
              <span className="font-bold text-(--color-accent)">OPERANTE</span>
            ) : urlStatus === "RESTRITO" ? (
              <span className="font-bold text-red-500">ACESSO RESTRITO</span>
            ) : (
              <span className="font-bold text-red-500">INOPERANTE</span>
            )}
          </div>
          <div>
            ACESSO:{" "}
            <span>
              {!accessUrl ? (
                <span className="italic">Acesso indisponível</span>
              ) : (
                accessUrl
              )}
            </span>
          </div>
          <div>
            DATA DE CRIAÇÃO: <span>{creationDate}</span>
          </div>
        </div>
        <hr className="my-4" />
        <div className="flex w-full justify-end mt-5 gap-2">
          <a
            href={!repoUrl ? "#" : repoUrl}
            target={!repoUrl ? "_self" : "_blank"}
            className="text-[10px] py-[6.5px] px-5 font-mono font-bold transition duration-100 border border-(--border-color)
            hover:border-(--color-text-primary)"
          >
            REPOSITÓRIO
          </a>
          <a
            href={!accessUrl ? "#" : accessUrl}
            target={!accessUrl ? "_self" : "_blank"}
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
