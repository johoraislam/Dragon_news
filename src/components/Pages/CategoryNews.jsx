import { useLoaderData } from "react-router";
import NewsCard from "../NewsCard";

const CategoryNews = () => {
  const { data: news } = useLoaderData();
  return (
    <div>
      <h2 className="text-2xl font-sans font-semibold">Dragon News Home</h2>
      <p>({news.length}) News found on this category</p>
      <div>
        {
            news.map((singleNews) => (
                <NewsCard key={singleNews._id} news={singleNews}></NewsCard>
            ))
        }

      </div>
    </div>
  );
};

export default CategoryNews;
