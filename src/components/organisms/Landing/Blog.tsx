import { useAppData } from "../../../Context/AppDatacontext";
import { Card, Container } from "../../molecules";

const Blog = () => {
  const { blogData } = useAppData();

  return (
    <div className="bg-gradient-to-b from-white/40 to-[#d0f3e6]/40 py-[50px]">
      <Container>
        <>
          <div className="text-center">
            <h1 className="text-[#343A40] font-semibold text-[25px] md:text-[45px]">
              Blog
            </h1>
          </div>
          <div className=" py-[20px] gap-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ">
            {blogData.map((item) => (
              <Card
                title={item.title}
                description={item.description}
                author={item.author}
                date={item.date}
                img={item.img}
                author_dp={item.author_dp}
              />
            ))}
          </div>
          <div className="flex gap-2 items-center text-[#009193] cursor-pointer hover:gap-4 transition-all duration-300">
            View More <img src="./read.svg" />
          </div>
        </>
      </Container>
    </div>
  );
};

export { Blog };
