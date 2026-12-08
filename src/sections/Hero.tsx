import vlogo from "../assets/vertical-logo.svg";
import Button from "../components/Button";
import Paragraph from "../components/Paragraph";

const Hero = () => {
  return (
    <div className="bg-[linear-gradient(to_right,var(--border-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--border-color)_1px,transparent_1px)] bg-size-[45px_45px] bg-center py-5 w-full px-[2%] flex flex-col m-auto">
      <Paragraph>
        OW // ESTÚDIO DE ENGENHARIA DIGITAL INDEPENDENTE — FORTALEZA, BR
      </Paragraph>

      <div className="py-10">
        <div className="flex items-center justify-center gap-30">
          <img src={vlogo} alt="Vertical Logo" className="select-none w-65" />
          <div className="font-(family-name:--type-title) font-bold text-4xl md:text-[55px] leading-none md:relative md:left-38">
            <div className="software-systems">SISTEMAS DE SOFTWARE</div>
            <div className="architected-beyond">ARQUITETADOS ALÉM DO</div>
            <div className="mb-3 convention text-(--color-accent)">
              CONVENCIONAL.
            </div>

            <Button
              className="font-sans cursor-pointer text-[12px]"
              type="submit"
            >
              <a href="#contact">ENTRAR EM CONTATO</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
