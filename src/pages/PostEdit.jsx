import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPosts, savePosts } from "../utils/localStorage";

function PostEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    content: "",
  });

  useEffect(() => {
    const posts = getPosts();

    const post = posts.find(
      (p) => p.id.toString() === id
    );

    if (post) {
      setFormData({
        title: post.title,
        author: post.author,
        content: post.content,
      });
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const posts = getPosts();

    const updatedPosts = posts.map((post) =>
      post.id.toString() === id
        ? {
            ...post,
            title: formData.title,
            author: formData.author,
            content: formData.content,
            updatedAt: new Date().toLocaleString(),
          }
        : post
    );

    savePosts(updatedPosts);

    alert("Post Updated Successfully!");

    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h2>Edit Post</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Title</label>
          <input
            type="text"
            name="title"
            className="form-control"
            value={formData.title}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Author</label>
          <input
            type="text"
            name="author"
            className="form-control"
            value={formData.author}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Content</label>
          <textarea
            rows="5"
            name="content"
            className="form-control"
            value={formData.content}
            onChange={handleChange}
          />
        </div>

        <button className="btn btn-success">
          Update Post
        </button>
      </form>
    </div>
  );
}

export default PostEdit;