import { getNewsDetailsId } from "@/library/data";
import Image from "next/image";
import Link from "next/link";

export const generateMetadata = async ({ params }) => {
  const { id } = await params;
  // console.log(id,"params");

  const news = await getNewsDetailsId(id);
  // console.log(news);
  return {
    title: news.title,
    description: news.details,
  };
};

const NewsPage = async ({ params }) => {
  const paramsRes = await params;
  const { id } = paramsRes;
  //   console.log(id);

  const news = await getNewsDetailsId(id);
  //   console.log(news);

  return (
    <div className="w-11/12 mx-auto my-5 ">
      <div className="card  border p-3 ">
        <div className="flex flex-col justify-center items-center">
          <div className="card-body flex flex-col justify-center items-center">
            <Image
              className="rounded-xl "
              src={news.image_url}
              alt={news.title}
              width={400}
              height={100}
              unoptimized
            />
            <h2 className="card-title">{news.title}</h2>
          </div>

          <div>
            <p className="text-center">{news.details}</p>
          </div>
        </div>
        <Link href={`/category/${news.category_id}`}>
          <button className="btn bg-purple-600">
            👈All news in this category
          </button>
        </Link>
      </div>
    </div>
  );
};

export default NewsPage;
