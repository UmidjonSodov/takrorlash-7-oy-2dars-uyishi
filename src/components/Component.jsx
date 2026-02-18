import axios from 'axios';
import React, { useEffect, useState } from 'react'

 export function Component() {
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
          {news.map((post, index) => (
              <p key={index}>{post.author}</p>
          ))}
      </div>
  );
}

export default Component
