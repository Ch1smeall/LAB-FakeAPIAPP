import { useState, useEffect } from "react";
import PostsContainer from "./PostsContainer.jsx";
import PostForm from "./PostForm.jsx";

export default function FakeApiApp() {
  const URL = "https://jsonplaceholder.typicode.com/posts";
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPost, setNewPost] = useState({ title: "", body: "" });

  // get posts
  useEffect(() => {
  const fetchPosts = async () => {
    const response = await fetch(URL);  
    const posts = await response.json(); 
    setData(posts);
    setLoading(false);
  };

  fetchPosts();
  }, []);


  // handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewPost({ ...newPost, [name]: value });
  };

  // add post
  const handleSubmit = (e) => {
    e.preventDefault();
    const fakeId = data.length + 1;
    const post = { ...newPost, id: fakeId };
    setData([post, ...data]);
    setNewPost({ title: "", body: "" });
  };

  return (
    <div>
      <h1>Fake API Post Platform</h1>
      <PostForm newPost={newPost} handleChange={handleChange} handleSubmit={handleSubmit} />
      {loading ? <h2>Loading...</h2> : <PostsContainer posts={data} />}
    </div>
  );
}
