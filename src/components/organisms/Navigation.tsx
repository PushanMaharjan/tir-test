import { useState } from "react";
import { Container } from "../molecules";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className="hidden md:block">
        <Container>
          <div className="p-4 flex items-center gap-2 justify-between">
            <img src="/logo.svg" alt="tirnu" className="w-[120px]" />
            <div className="lg:flex hidden gap-5 cursor-pointer [&>*:hover]:text-[#009193]">
              <div>About</div>
              <div>Features</div>
              <div>Download</div>
              <div>Support</div>
              <div>Partners</div>
            </div>
            <div className="flex gap-5 items-center">
              <img
                src="/search.svg"
                alt="menu"
                className="w-10 h-10 p-2 cursor-pointer"
              />

              <button className="text-[#009193] border-1 border-[#009193] px-5 py-2 rounded-[40px] cursor-pointer hover:bg-[#009193] hover:text-white transition">
                Get The App
              </button>
              <img
                src="/burger.svg"
                alt="burger"
                className="w-[50px] lg:hidden block cursor-pointer"
                onClick={() => setIsOpen(true)}
              />
            </div>
          </div>
        </Container>
      </div>
      <div className="md:hidden p-[10px] flex justify-between items-center">
        <img src="/logo.svg" alt="tirnu" className="w-[80px]" />
        <div className="flex gap-2 items-center">
          <img
            src="/search.svg"
            alt="menu"
            className="w-10 h-10 p-2 cursor-pointer"
          />
          <img
            src="/burger.svg"
            alt="burger"
            className="w-[50px]"
            onClick={() => setIsOpen(true)}
          />
        </div>
      </div>
      <div
        className={`
          fixed top-0 right-0 h-full w-64 bg-[#fff] shadow-lg z-50
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="flex justify-end items-center p-8 pt-10">
          <img
            src="/close.svg"
            alt="close"
            className="w-[20px]"
            onClick={() => setIsOpen(false)}
          />
        </div>
        <div className="p-4">
          <div className="flex flex-col gap-5 cursor-pointer [&>*:hover]:text-[#009193]">
            <div className="flex flex-col gap-5">
              <div>About</div>
              <div>Features</div>
              <div>Download</div>
              <div>Support</div>
              <div>Partners</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export { Navigation };
