import { Container } from "../../molecules";

const Hero = () => {
  return (
    <div className="relative md:min-h-[700px]">
      <Container>
        <div className="flex flex-col md:flex-row justify-between min-h-[650px] md:pt-[100px] relative">
          <div className="w-full md:max-w-[200px] lg:max-w-[400px]">
            <div className="font-semibold text-3xl  md:text-4xl lg:text-6xl pb-[20px]">
              We Help You Keep Your Money Where It Belongs
            </div>
            <div>
              At TRTU we care about your future. We help you invest the way you
              want. So you can relax, have fun and get your fund grow
            </div>
            <button className="text-[#009193] block md:hidden w-full md:w-auto border-1 mt-[20px] border-[#009193] px-5 py-2 rounded-[40px] cursor-pointer hover:bg-[#009193] hover:text-white transition">
              Get The App
            </button>
            <button className="text-[#fff] bg-[#009193] w-full md:w-auto mt-[10px] md:mt-[20px] border-1 border-[#009193] px-5 py-2 rounded-[40px] cursor-pointer hover:bg-[#fff] hover:text-[#009193] transition">
              Get Started
            </button>
          </div>
          <div className="flex right-0 mt-[10px] md:mt-0 justify-center items-end ">
            <img
              src="./hero-screen.png"
              alt="hero-screen"
              className="object-contain w-full max-w-[500px]"
            />
          </div>
        </div>
      </Container>
      <img
        src="/hero.svg"
        alt="hero"
        className="w-full h-auto z-10 absolute bottom-0"
      />
    </div>
  );
};

export { Hero };
