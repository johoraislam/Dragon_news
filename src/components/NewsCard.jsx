import { NavLink } from "react-router";

const NewsCard = ({ news }) => {

  return (
    <div className="max-w-full mx-auto my-4 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <img
        src={news.image_url}
        alt={news.title}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">
        {/* Title */}
        <h2 className="text-xl font-bold text-gray-800 mb-2">{news.title}</h2>

        {/* Short details */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {news.details.slice(0,150)}...{" "}
          <NavLink to={`/news/${news._id}`} className="text-primary">Read more</NavLink>
        </p>

        {/* Author info */}
        <div className="flex items-center mb-4">
          <img
            src={news.author.img}
            alt={news.author.name}
            className="w-10 h-10 rounded-full object-cover border"
          />
          <div className="ml-3">
            <h4 className="text-gray-800 font-medium">{news.author.name}</h4>
            <p className="text-gray-500 text-xs">
              {news.author.published_date || "Date not available"}
            </p>
          </div>
        </div>

        {/* Views & Rating */}
        <div className="flex justify-between items-center text-sm text-gray-600 border-t pt-3">
          <p>👁 {news.total_view} views</p>
          <p>
            ⭐ {news.rating.number}{" "}
            <span className="text-yellow-600">({news.rating.badge})</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
