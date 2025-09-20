
import React, { useEffect, useState } from 'react';
import axios from 'axios';


const blogs = [
  {
    id: 1,
    title: 'How to Learn React',
    author: 'Jane Doe',
    content: 'React is a popular JavaScript library for building user interfaces. Start by learning components, props, and state.'
  },
  {
    id: 2,
    title: 'Understanding JavaScript Closures',
    author: 'John Smith',
    content: 'Closures are a fundamental concept in JavaScript. They allow functions to access variables from an enclosing scope.'
  },
  {
    id: 3,
    title: 'Tips for Effective Web Design',
    author: 'Emily Johnson',
    content: 'Good web design is about usability, accessibility, and aesthetics. Keep your layouts simple and intuitive.'
  }
];


const Home = () => {
  const [textData, setTextData] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8080/hello')
      .then(response => {
        setTextData(response.data);
      })
      .catch(err => {
        setError('Failed to fetch data');
      });
  }, []);

  return (
    <div className="blogs-page">
      <h1>The text data fetched from backend is: {textData}</h1>
      <h1>Blogs</h1>
      {/* Display fetched text data */}
      {error && <div style={{color: 'red'}}>{error}</div>}
      {textData && <div className="fetched-text">{textData}</div>}
      {/* ...existing code... */}
      {blogs.map(blog => (
        <div key={blog.id} className="blog-card">
          <h2>{blog.title}</h2>
          <p><strong>By:</strong> {blog.author}</p>
          <p>{blog.content}</p>
        </div>
      ))}
    </div>
  );
};

export default Home;
