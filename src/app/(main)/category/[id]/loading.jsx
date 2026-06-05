import React from 'react';

const NewsLoadingPage = () => {
    return (
        <div className='flex items-center justify-center h-[100vh] font-bold'>
           <h2> News by category Loagding </h2>
            <span className="loading loading-dots loading-md ml-1"></span>
        </div>
    );
};

export default NewsLoadingPage;