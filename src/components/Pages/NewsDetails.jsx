import { NavLink, useLoaderData } from "react-router";
import Header from "../Header";
import RightNavbar from "../Layout-components/RightNavbar";

const NewsDetails = () => {
  const data = useLoaderData();
  const news = data.data[0];
  return (
    <div>
      <header>
        <Header></Header>
      </header>
      <main className="w-11/12 mx-auto grid grid-cols-12 gap-5">
        <section className="col-span-9">
          <h2 className="font-sans font-semibold my-3">Drogon News</h2>
          <div class="max-w-4xl mx-auto bg-white shadow-md rounded-md overflow-hidden">
            <img
              src={news && news.image_url}
              alt="News Image"
              class="w-full h-72 object-cover"
            />

            <div class="p-6">
              <h2 class="text-2xl font-bold mb-2">{news.title}</h2>

              <p class="text-sm text-gray-500 mb-4">
                Wednesday, August 24, 2022 | Tags: Biden, EU, Euro, Europe, Joe
                Biden, Military, News, Russia, Security, UK, Ukraine, United
                States
              </p>

              <p class="text-gray-700 leading-relaxed mb-6">
                {news && news.details}
              </p>

              <NavLink
                to={`/category/${news?.category_id}`}
                className={({ isActive }) =>
                  `block w-2/4 px-5 py-3 font-medium rounded-md transition-colors duration-300 
                    ${
                    isActive
                        ? "bg-red-700 text-white"
                        : "bg-red-600 text-white  hover:bg-red-700" }`
                }
              >
                ← All news in this category
              </NavLink>
            </div>
          </div>
        </section>
        <aside className="col-span-3">
          <RightNavbar></RightNavbar>
        </aside>
      </main>
    </div>
  );
};

export default NewsDetails;
