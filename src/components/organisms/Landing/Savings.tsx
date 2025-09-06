import { Container } from "../../molecules";

const Savings = () => {
  return (
    <div className="bg-[linear-gradient(180deg,rgba(208,243,230,0.5)_0%,rgba(255,255,255,0.5)_99.64%)] py-[50px] md:py-[100px]">
      <Container>
        <div className="flex flex-col lg:flex-row">
          <div className="flex-1">
            <img src="./saving.png" alt="solutions" className="md:mt-[50px]" />
          </div>

          <div className="flex items-center">
            <div className="w-full lg:max-w-[400px] flex flex-col gap-5">
              <div className="text-[#009193]">
                Your Traditional banking wint offer you what we offer
              </div>
              <div className="font-semibold text-3xl md:text-4xl pb-[20px]">
                High Value Crypto Savings Account{" "}
              </div>
              <div>
                <p>Make your savings account work for you</p>
                <p>
                  Earn up to 25% interest on the crypto you buy hold or transfer
                </p>
              </div>
              <button className="text-[#fff] bg-[#009193] mt-[20px] border-1 border-[#009193] px-5 py-2 rounded-[40px] cursor-pointer hover:bg-[#fff] hover:text-[#009193] transition">
                Start EARNING from TODAY
              </button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export { Savings };
