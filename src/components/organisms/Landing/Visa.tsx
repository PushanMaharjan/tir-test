import { Container } from "../../molecules";

const Visa = () => {
  return (
    <div className="bg-[linear-gradient(180deg,rgba(208,243,230,0.5)_0%,rgba(255,255,255,0.5)_99.64%)] pt-[20px]">
      <Container>
        <>
          <div className="flex flex-col md:flex-row justify-between z-2 relative items-center">
            <div className="w-full md:max-w-[40%]">
              <div className="font-semibold text-2xl md:text-4xl pb-[20px]">
                Tirnu Visa Debit Card
              </div>
              <div className="w-full max-w-[350px] text-[14px] md:text-[16px]">
                Use Cryptocurrencies like FIAT in everyday’s spendings
              </div>
              <div className="flex gap-4 mt-[20px]">
                <img src="./apay.png" alt="hero-screen" className="w-[80px]" />
                <img src="./gpay.png" alt="hero-screen" className="w-[80px]" />
              </div>
            </div>
            <div className="flex-1">
              <img src="./visa.png" alt="hero-screen" className="w-full" />
            </div>
          </div>
        </>
      </Container>
    </div>
  );
};

export { Visa };
