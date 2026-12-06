import hlogo from "../assets/horizontal-logo.svg";

const Header = () => {
  return (
    <header className="mb-3 w-full m-auto text-[12.5px]">
      <div className="px-1.5 py-8 flex justify-between items-center">
        <div>
          <a href="https://youtube.com/" target="_blank">
            <img
              className="select-none w-37.5"
              src={hlogo}
              alt="Horizontal Logo"
            />
          </a>
        </div>
        <div className="text-(--color-text-secondary)">
          <nav className="flex gap-6.25">
            <a className="" href="#projects" target="_blank">
              1. Google
            </a>
            <a href="https://youtube.com/" target="_blank">
              2. Youtube
            </a>
            <a href="https://twitter.com/" target="_blank">
              3. Twitter
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
