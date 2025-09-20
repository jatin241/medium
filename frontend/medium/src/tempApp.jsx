import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const App = () => {
  //const { slug } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    const viewArticle = async () => {
      try {
        // Call API to increment view count
        const res = await axios.post(`http://localhost:3000/articles/my-first-article/viewed`);
        console.log(res)
        setArticle(res.data); // contains updated viewCount, title, etc.
      } catch (err) {
        console.log('Error fetching article view count:', err);
      }
    };

   viewArticle();
  }, []);

  return (
    <>
      {article ? (
        <div>
          <h1>{article.title}</h1>
          <p>👁️ {article.viewCount} views</p>
          <p>{article.content}</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </>
  );
};

export default App;
