import Link from "next/link";
import React from "react";

const LeftSideBar = async({categories,activeId}) => {
    
  return (
    <div>
      <h2 className="font-bold text-md"> All Categories</h2>
      <ul className="flex flex-col gap-3 mt-3 text-center">
        {categories.map((category) => {
          return (
            <li
              className={`${activeId === category.category_id  && "bg-slate-200 text-black"}`}
              key={category.category_id}
            >
              <Link className="text-gray-400" href={`/category/${category.category_id}`}>
              {category.category_name}
              </Link>

            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default LeftSideBar;
