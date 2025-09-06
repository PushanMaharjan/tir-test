interface CardProps {
  title: string;
  description: string;
  author: string;
  date: string;
  img: string;
  author_dp: string;
}
const Card = ({
  title,
  description,
  author,
  date,
  img,
  author_dp,
}: CardProps) => {
  return (
    <div className="w-full rounded-lg overflow-hidden shadow-lg bg-white">
      <img
        src={img}
        alt="Glass building"
        className="w-full h-48 object-cover"
      />

      <div className="p-5">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">{title}</h2>

        <p className="text-gray-600 text-sm">{description}</p>

        <div className="flex items-center justify-between mt-5 text-sm text-gray-500">
          <div className="flex items-center">
            <img
              src={author_dp}
              alt="Author"
              className="w-6 h-6 rounded-full mr-2"
            />
            <span>{author}</span>
          </div>

          <span>{date}</span>
        </div>
      </div>
    </div>
  );
};

export { Card };
