import { Container } from "../../molecules";

const Crypto = () => {
  return (
    <div className="bg-[linear-gradient(180deg,rgba(208,243,230,0.5)_0%,rgba(255,255,255,0.5)_99.64%)] relative pt-[100px]">
      <Container>
        <div className="text-center">
          <h1 className="text-[#343A40] font-semibold text-[30px] md:text-[45px]">
            Crypto Signals
          </h1>
          <div className="text-[#000] font-normal text-[18px] md:text-[22px] w-full max-w-[900px] mx-auto mt-[10px]">
            Subscribe to our premium crypto signals to buy or sell your crypto
            assets. We support you to make informed decisions.
          </div>

          {/* Make crypto image positioned */}
          <img
            src="./crypto.png"
            alt="crypto"
            className="w-full relative z-20 mt-[50px] max-w-[600px] m-auto"
          />
        </div>
      </Container>

      <img
        src="./fiat.png"
        alt="fiat"
        className="w-full h-auto absolute bottom-0 z-10"
      />
    </div>
  );
};

export { Crypto };
