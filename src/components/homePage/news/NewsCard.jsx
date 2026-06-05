import Image from "next/image";
import Link from "next/link";
import React from "react";

const NewsCard = ({ news }) => {
  console.log(news);
  return (
    <div className="card  flex flex-col justify-center items-center border p-5">
      <div className="card-body ">
        <h2 className="card-title">{news.title}</h2>
        <Image 
          className="rounded-xl "
          src={news.image_url}
          alt={news.title}
          width={200}
          height={200}
           unoptimized
        />
      </div>
     <div>
         <p className="line-clamp-3">{news.details}</p>
         <Link href={`/news/${news._id}`}>
         <button className="font-bold text-red-400 underline">Read more</button>
         </Link>
     </div>
    </div>
  );
};

export default NewsCard;
