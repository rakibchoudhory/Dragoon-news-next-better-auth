import LeftSideBar from "@/components/homePage/news/LeftSideBar";
import NewsCard from "@/components/homePage/news/NewsCard";
import RightSideBar from "@/components/homePage/news/RightSideBar";
import { getCategories, getNewsByCategoryId } from "@/lib/data";
import React from "react";

const NewsCategoryPage = async ({ params }) => {
  const paramRes = await params;
  const { id } = paramRes;
  //   console.log("params", id);

  const categories = await getCategories();
  // console.log(categories, "categories");

  const news = await getNewsByCategoryId(id);
  //   console.log(news, "news");

  return (
    <div
      className="grid grid-cols-12 gap-4 
    w-11/12 mx-auto my-10"
    >
      <div className="font-bold text-md  col-span-3 p-2 rounded-xl ">
        <LeftSideBar categories={categories} activeId={id} />
      </div>

      <div className="  col-span-6  p-2 rounded-xl">
        <h1 className="mb-4 font-bold">All News</h1>

        <div className="space-y-4">
          {news.length > 0 ? (
            news.map((n) => {
              return (
                <NewsCard key={n._id} news={n}/>
              );
            })
          ) : (
            <h2 className="font-bold text-center text-xl">No news found</h2>
          )}
        </div>
      </div>

      <div className=" col-span-3  p-2 rounded-xl">
        <RightSideBar />
      </div>
    </div>
  );
};

export default NewsCategoryPage;
