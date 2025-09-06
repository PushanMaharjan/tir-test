import { Container } from "../../molecules";

const Convert = () => {
  return (
    <div className="bg-[linear-gradient(180deg,rgba(208,243,230,0.5)_0%,rgba(255,255,255,0.5)_99.64%)] relative pt-[50px] md:pt-[100px]">
      <Container>
        <>
          <div className="flex flex-col gap-5 md:flex-row  justify-between md:min-h-[500px] z-2 relative items-center">
            <div className="font-semibold text-[22px] md:text-[25px] w-full md:max-w-[40%]">
              <div className=" w-full md:max-w-[350px]">
                Convert Fiat to Crypto Easily From Your Own Bank Account.
              </div>
            </div>
            <div className="">
              <img src="./convert.png" alt="hero-screen" className="w-full" />
            </div>
          </div>
        </>
      </Container>
      <img
        src="./fiat.png"
        alt="fiat"
        className="w-full h-auto z-1 absolute bottom-0"
      />
    </div>
  );
};

export { Convert };
