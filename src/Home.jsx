import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Home() {
      const [news, setNews] = useState([]);
    useEffect(() => {
        async function fetchData() {
            const res = await axios.get(
                "https://newsapi.org/v2/everything?q=tesla&from=2026-01-17&sortBy=publishedAt&apiKey=072a027b4d0642bf9aea3f353960ed3b",
            );
            setNews(res.data.articles);
        }
        fetchData();
    }, []);
  return (
    <div>
      {/* Search bar */}
      <div>
        <input type="text" placeholder='Searching...' className='border border-blue-600 border-2 w-full  text-[20px] font-bold p-3 shadow-[0_6px_7px_rgba(0,0,0,0.3)] focus:outline-none'/>
      </div>
         {/* Search bar end */}

        {/* Fetch Data */}

        <div>
        <div className=' grid grid-cols-4 gap-8 gridro mt-20'>
       {news.slice(0, 40).map((post, index) => (
   <div key={index} className=" overflow-hidden">

  <div className="relative">
    {post.urlToImage && (
      <img
        src={post.urlToImage}
        alt={post.title}
        className="w-full h-88 object-cover"
      />
    )}

    <p className="absolute bottom-0 left-0 bg-white text-sm text-zinc-600 px-4 py-2 font-medium">
      Science
    </p>
  </div>

  <div className="p-4">
    <p className="font-semibold text-lg">
      {post.title}
    </p>
  </div>

</div>

            ))}
          </div>

        </div>

    </div>
  )
}

export default Home
