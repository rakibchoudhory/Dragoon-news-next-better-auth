import React from 'react';
import Marquee from 'react-fast-marquee';

 const newsData = [
  {
    id: 1,
    title: "Bangladesh launches new digital education initiative",
    category: "Education",
    date: "2026-06-02",
  },
  {
    id: 2,
    title: "National cricket team wins thrilling series finale",
    category: "Sports",
    date: "2026-06-02",
  },
  {
    id: 3,
    title: "Tech startups attract record investment this year",
    category: "Technology",
    date: "2026-06-01",
  },
  {
    id: 4,
    title: "Government announces new infrastructure projects",
    category: "Politics",
    date: "2026-06-01",
  },
  {
    id: 5,
    title: "Scientists discover promising renewable energy solution",
    category: "Science",
    date: "2026-05-31",
  },
  {
    id: 6,
    title: "International trade conference begins in Dhaka",
    category: "Business",
    date: "2026-05-31",
  },
];

const BreakingNews = () => {
    return (
        <div className='flex justify-between gap-4 items-center bg-gray-200 p-3 w-11/12 mx-auto rounded-md'>
            <button className='btn bg-pink-500 text-white'>Latest News</button>
            <Marquee pauseOnHover={true} speed={100}>
                {
                    newsData.map(n => {
                        return <span className='ml-10' key={n.id}>{n.title}</span>
                    })
                }
            </Marquee>
        </div>
    );
};

export default BreakingNews;