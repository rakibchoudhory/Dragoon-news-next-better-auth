import React from 'react';

const loadingPage = () => {
    return (
        <div className='flex items-center justify-center h-[100vh] font-bold'>
           <h2> Global Loagding</h2>
            <span className="loading loading-dots loading-md"></span>
        </div>
    );
};

export default loadingPage;