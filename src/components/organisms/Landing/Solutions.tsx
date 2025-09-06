import { useAppData } from "../../../Context/AppDatacontext";
import { Container } from "../../molecules";

const Solutions = () => {
  const { serviceData } = useAppData();

  return (
    <div className="bg-[linear-gradient(180deg,rgba(208,243,230,0.4)_0%,rgba(255,255,255,0)_100%)] py-[50px] md:py-[100px]">
      <Container>
        <div className="text-center mb-[50px]">
          <h1 className="text-[#343A40] font-bold text-[25px] md:text-[45px]">
            Our Solutions
          </h1>
          <div className="text-[#000] font-normal text-[18px] md:text-[22px] w-full max-w-[900px] mx-auto mt-[10px]">
            A digital banking platform where consumers and businesses have
            single access to various financial products enabling them to
          </div>
        </div>
        <div className="flex flex-col lg:flex-row">
          <div className="flex-1">
            <img src="./solution.png" alt="solutions" className="mt-[50px]" />
          </div>

          <div className="[&>*]:border-b [&>*]:border-[#788CA5] [&>*:last-child]:border-b-0 ">
            {serviceData.map((item) => (
              <div className="flex flex-col gap-5 w-full max-w-[500px] mt-[20px] pb-[20px]">
                <div className="font-semibold  md:text-[24px] text-[20px]">
                  {item.title}
                </div>
                <div className=" text-[18px] md:text-[16px]">
                  {item.description}
                </div>
                <div className="flex gap-2 items-center text-[#009193] cursor-pointer hover:gap-4 transition-all duration-300">
                  Read More <img src="./read.svg" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export { Solutions };
