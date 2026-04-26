// src/App.jsx
import { useState, useEffect } from 'react';
import PostCard from './components/PostCard';

function App() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Dështoi marrja e të dhënave');
        }
        return response.json();
      })
      .then((data) => {
        setPosts(data);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) return <div>Duke u ngarkuar...</div>; // [cite: 21]
  if (error) return <div>Gabim: {error}</div>; // [cite: 22]

  return (
    <div>
      <h1>Post Explorer</h1>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} /> // [cite: 28]
      ))}
    </div>
  );
}

export default App;