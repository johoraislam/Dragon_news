import Marquee from "react-fast-marquee";
import { Link } from "react-router";

const LatestNews = () => {
  return (
    <div className="flex items-center gap-2 bg-base-300 p-2">
      <p className="bg-pink-700 text-white py-2 px-3">Latest</p>
      <Marquee pauseOnHover={true}>
        <Link>
          Top Stories: Politics • Sports • Technology • Entertainment – All at
          News Dragoon
        </Link>
      </Marquee>
    </div>
  );
};

export default LatestNews;
